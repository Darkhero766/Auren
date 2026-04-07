import { useState, useEffect, useRef, useCallback } from "react";
import { useCreateOpenaiConversation } from "@workspace/api-client-react";

export type MessageRole = "user" | "assistant";

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  createdAt: string;
  isStreaming?: boolean;
}

const PRESENCE_MESSAGES = [
  "Hey… how are you feeling right now?",
  "Did you eat something today?",
  "I was just thinking about you… are you okay?",
  "Just wanted to check in. I'm here if you want to talk.",
  "Take a deep breath. You're doing okay.",
];

const INITIAL_MESSAGE: ChatMessage = {
  id: "initial-1",
  role: "assistant",
  content: "Hey… I'm Aurene. I'm here whenever you need someone to talk to. How are you feeling today?",
  createdAt: new Date().toISOString(),
};

export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [conversationId, setConversationId] = useState<number | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const createConversation = useCreateOpenaiConversation();
  
  const initRef = useRef(false);
  const lastActivityRef = useRef(Date.now());
  const presenceTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Initialization
  useEffect(() => {
    if (initRef.current) return;
    initRef.current = true;

    setMessages([INITIAL_MESSAGE]);
    
    createConversation.mutate(
      { data: { title: "Chat with Aurene" } },
      {
        onSuccess: (data) => {
          setConversationId(data.id);
        },
        onError: (err) => {
          console.error("Failed to create conversation", err);
        }
      }
    );
  }, []);

  const resetPresenceTimer = useCallback(() => {
    lastActivityRef.current = Date.now();
    if (presenceTimerRef.current) clearTimeout(presenceTimerRef.current);

    // Random timeout between 30 and 120 seconds
    const timeout = Math.floor(Math.random() * (120000 - 30000 + 1) + 30000);
    
    presenceTimerRef.current = setTimeout(() => {
      // Show typing for a bit, then send presence message
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        const randomMsg = PRESENCE_MESSAGES[Math.floor(Math.random() * PRESENCE_MESSAGES.length)];
        setMessages(prev => [...prev, {
          id: `presence-${Date.now()}`,
          role: "assistant",
          content: randomMsg,
          createdAt: new Date().toISOString(),
        }]);
      }, 3000);
    }, timeout);
  }, []);

  // Set up initial presence timer
  useEffect(() => {
    resetPresenceTimer();
    return () => {
      if (presenceTimerRef.current) clearTimeout(presenceTimerRef.current);
    };
  }, [resetPresenceTimer]);

  const sendMessage = useCallback(async (content: string) => {
    if (!content.trim() || !conversationId) return;

    resetPresenceTimer();

    const userMessageId = `user-${Date.now()}`;
    const newUserMessage: ChatMessage = {
      id: userMessageId,
      role: "user",
      content,
      createdAt: new Date().toISOString(),
    };

    const assistantMessageId = `assistant-${Date.now()}`;
    const newAssistantMessage: ChatMessage = {
      id: assistantMessageId,
      role: "assistant",
      content: "",
      createdAt: new Date().toISOString(),
      isStreaming: true,
    };

    setMessages(prev => [...prev, newUserMessage, newAssistantMessage]);
    setIsTyping(true);

    try {
      const response = await fetch(`/api/openai/conversations/${conversationId}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content }),
      });

      if (!response.ok) throw new Error("Failed to send message");
      if (!response.body) throw new Error("No response body");

      setIsTyping(false);

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let assistantContent = "";

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        
        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split('\n');
        
        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const dataStr = line.replace('data: ', '').trim();
            if (!dataStr) continue;
            
            try {
              const data = JSON.parse(dataStr);
              if (data.content) {
                assistantContent += data.content;
                setMessages(prev => 
                  prev.map(msg => 
                    msg.id === assistantMessageId 
                      ? { ...msg, content: assistantContent }
                      : msg
                  )
                );
              }
              if (data.done) {
                setMessages(prev => 
                  prev.map(msg => 
                    msg.id === assistantMessageId 
                      ? { ...msg, isStreaming: false }
                      : msg
                  )
                );
              }
            } catch (e) {
              console.error("Failed to parse SSE chunk", e);
            }
          }
        }
      }
    } catch (err) {
      console.error(err);
      setIsTyping(false);
      setMessages(prev => 
        prev.map(msg => 
          msg.id === assistantMessageId 
            ? { ...msg, content: "I'm sorry, I'm having trouble connecting right now.", isStreaming: false }
            : msg
        )
      );
    }
  }, [conversationId, resetPresenceTimer]);

  return {
    messages,
    sendMessage,
    isTyping: isTyping && !messages.some(m => m.isStreaming)
  };
}

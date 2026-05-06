import { useState, useRef, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';

const API_BASE = '/api';

export function useChat() {
  const [messages, setMessages] = useState([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [conversationId, setConversationId] = useState(() => uuidv4());
  const [conversations, setConversations] = useState(() => {
    const saved = localStorage.getItem('chatbot-conversations');
    return saved ? JSON.parse(saved) : [];
  });
  const abortControllerRef = useRef(null);

  const saveConversations = useCallback((convs) => {
    setConversations(convs);
    localStorage.setItem('chatbot-conversations', JSON.stringify(convs));
  }, []);

  const sendMessage = useCallback(async (content) => {
    if (!content.trim() || isStreaming) return;

    const userMessage = {
      id: uuidv4(),
      role: 'user',
      content: content.trim(),
      timestamp: new Date().toISOString(),
    };

    const assistantMessage = {
      id: uuidv4(),
      role: 'assistant',
      content: '',
      timestamp: new Date().toISOString(),
      isStreaming: true,
    };

    setMessages(prev => [...prev, userMessage, assistantMessage]);
    setIsStreaming(true);

    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      const response = await fetch(`${API_BASE}/chat/stream`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: content.trim(),
          conversationId: conversationId,
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let fullContent = '';

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        // Parse SSE data lines
        const lines = chunk.split('\n');
        for (const line of lines) {
          if (line.startsWith('data:')) {
            const data = line.slice(5);
            if (data.trim() === '[DONE]') continue;
            fullContent += data;
          } else if (line.trim() && !line.startsWith(':')) {
            // Plain text chunk (non-SSE format)
            fullContent += line;
          }
        }

        setMessages(prev => prev.map(msg =>
          msg.id === assistantMessage.id
            ? { ...msg, content: fullContent }
            : msg
        ));
      }

      // Finalize message
      setMessages(prev => prev.map(msg =>
        msg.id === assistantMessage.id
          ? { ...msg, content: fullContent, isStreaming: false }
          : msg
      ));

      // Update conversation list
      const title = content.trim().slice(0, 40) + (content.length > 40 ? '...' : '');
      setConversations(prev => {
        const exists = prev.find(c => c.id === conversationId);
        let updated;
        if (exists) {
          updated = prev.map(c => c.id === conversationId ? { ...c, title, updatedAt: new Date().toISOString() } : c);
        } else {
          updated = [{ id: conversationId, title, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }, ...prev];
        }
        localStorage.setItem('chatbot-conversations', JSON.stringify(updated));
        return updated;
      });

    } catch (error) {
      if (error.name === 'AbortError') {
        setMessages(prev => prev.map(msg =>
          msg.id === assistantMessage.id
            ? { ...msg, content: fullContent || '⏹ Đã dừng tạo phản hồi.', isStreaming: false }
            : msg
        ));
      } else {
        setMessages(prev => prev.map(msg =>
          msg.id === assistantMessage.id
            ? { ...msg, content: `❌ Lỗi: ${error.message}`, isStreaming: false }
            : msg
        ));
      }
    } finally {
      setIsStreaming(false);
      abortControllerRef.current = null;
    }
  }, [conversationId, isStreaming]);

  const stopStreaming = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
  }, []);

  const newChat = useCallback(() => {
    const newId = uuidv4();
    setConversationId(newId);
    setMessages([]);
    setIsStreaming(false);
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
  }, []);

  const switchConversation = useCallback((id) => {
    setConversationId(id);
    setMessages([]);
    setIsStreaming(false);
  }, []);

  const deleteConversation = useCallback((id) => {
    setConversations(prev => {
      const updated = prev.filter(c => c.id !== id);
      localStorage.setItem('chatbot-conversations', JSON.stringify(updated));
      return updated;
    });
    if (id === conversationId) {
      newChat();
    }
  }, [conversationId, newChat]);

  return {
    messages,
    isStreaming,
    conversationId,
    conversations,
    sendMessage,
    stopStreaming,
    newChat,
    switchConversation,
    deleteConversation,
  };
}

import { useRef, useEffect } from 'react';
import MessageBubble from './MessageBubble';
import { Bot, Brain, Code, Zap, BookOpen } from 'lucide-react';

function ChatWindow({ messages, isStreaming, onSuggestionClick }) {
  const messagesEndRef = useRef(null);
  const chatWindowRef = useRef(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  if (messages.length === 0) {
    return (
      <div className="chat-window">
        <div className="welcome-screen">
          <div className="welcome-icon"><Bot size={40} /></div>
          <h2>TrungHieuVipProLuxury</h2>
          <p>Xin chào! Tôi là trợ lý AI. Hãy hỏi tôi bất cứ điều gì bạn muốn biết.</p>
          <div className="welcome-suggestions">
            <div className="suggestion-card" onClick={() => onSuggestionClick('Giải thích machine learning cho người mới bắt đầu')}>
              <div className="suggestion-icon"><Brain size={24} color="var(--text-secondary)" /></div>
              <div className="suggestion-text">Giải thích machine learning cho người mới bắt đầu</div>
            </div>
            <div className="suggestion-card" onClick={() => onSuggestionClick('Viết một đoạn code Python sắp xếp mảng')}>
              <div className="suggestion-icon"><Code size={24} color="var(--text-secondary)" /></div>
              <div className="suggestion-text">Viết code Python sắp xếp mảng</div>
            </div>
            <div className="suggestion-card" onClick={() => onSuggestionClick('So sánh React và Vue.js')}>
              <div className="suggestion-icon"><Zap size={24} color="var(--text-secondary)" /></div>
              <div className="suggestion-text">So sánh React và Vue.js</div>
            </div>
            <div className="suggestion-card" onClick={() => onSuggestionClick('Cho tôi một số tips học lập trình hiệu quả')}>
              <div className="suggestion-icon"><BookOpen size={24} color="var(--text-secondary)" /></div>
              <div className="suggestion-text">Tips học lập trình hiệu quả</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="chat-window" ref={chatWindowRef}>
      <div className="chat-messages">
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} />
        ))}
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
}

export default ChatWindow;

import { useState, useRef, useEffect } from 'react';

import { Square, ArrowUp } from 'lucide-react';

function ChatInput({ onSend, onStop, isStreaming }) {
  const [input, setInput] = useState('');
  const textareaRef = useRef(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 150) + 'px';
    }
  }, [input]);

  const handleSubmit = () => {
    if (!input.trim() || isStreaming) return;
    onSend(input);
    setInput('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="chat-input-container">
      <div className="chat-input-wrapper">
        <div className="chat-input-box">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Nhập tin nhắn..."
            rows={1}
            disabled={isStreaming}
            id="chat-input"
          />
          {isStreaming ? (
            <button className="send-btn stop-btn" onClick={onStop} title="Dừng" id="stop-btn">
              <Square size={16} fill="currentColor" />
            </button>
          ) : (
            <button
              className="send-btn"
              onClick={handleSubmit}
              disabled={!input.trim()}
              title="Gửi"
              id="send-btn"
            >
              <ArrowUp size={16} />
            </button>
          )}
        </div>
        <div className="chat-input-hint">
          Enter để gửi · Shift+Enter để xuống dòng
        </div>
      </div>
    </div>
  );
}

export default ChatInput;

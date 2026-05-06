import { useRef, useEffect } from 'react';
import MessageBubble from './MessageBubble';
import { Bot, Code2, GraduationCap, MessageCircleQuestion, Sparkles, Wand2 } from 'lucide-react';

const suggestions = [
  {
    icon: GraduationCap,
    title: 'Lộ trình học React',
    description: 'Tạo kế hoạch 14 ngày kèm bài tập nhỏ mỗi ngày',
    prompt: 'Hãy tạo cho tôi lộ trình học React trong 14 ngày, có bài tập thực hành mỗi ngày.',
  },
  {
    icon: Code2,
    title: 'Sửa lỗi đoạn code',
    description: 'Dán code và nhờ phân tích lỗi, tối ưu cách viết',
    prompt: 'Tôi sẽ gửi một đoạn code. Hãy tìm lỗi, giải thích nguyên nhân và đề xuất cách sửa rõ ràng.',
  },
  {
    icon: MessageCircleQuestion,
    title: 'Luyện phỏng vấn',
    description: 'Đặt câu hỏi frontend và chấm câu trả lời của tôi',
    prompt: 'Hãy phỏng vấn tôi vị trí Frontend Developer. Hỏi từng câu một và nhận xét câu trả lời của tôi.',
  },
  {
    icon: Wand2,
    title: 'Viết nội dung nhanh',
    description: 'Soạn email, mô tả sản phẩm hoặc bài đăng ngắn',
    prompt: 'Hãy giúp tôi viết một nội dung chuyên nghiệp, ngắn gọn và dễ hiểu theo yêu cầu tôi đưa ra.',
  },
];

function ChatWindow({ messages, onSuggestionClick }) {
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
          <div className="welcome-icon"><Bot size={34} /></div>
          <span className="welcome-kicker"><Sparkles size={15} /> AI assistant workspace</span>
          <h2>CHATBOT_AI</h2>
          <p>Chọn một gợi ý bên dưới hoặc nhập câu hỏi của bạn để bắt đầu cuộc trò chuyện.</p>

          <div className="welcome-suggestions">
            {suggestions.map(({ icon: Icon, title, description, prompt }) => (
              <button
                key={title}
                type="button"
                className="suggestion-card"
                onClick={() => onSuggestionClick(prompt)}
              >
                <span className="suggestion-icon"><Icon size={22} /></span>
                <span className="suggestion-content">
                  <span className="suggestion-title">{title}</span>
                  <span className="suggestion-text">{description}</span>
                </span>
              </button>
            ))}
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

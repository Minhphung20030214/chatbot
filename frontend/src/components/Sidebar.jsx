import { Plus, MessageSquare, X, Bot } from 'lucide-react';

function Sidebar({
  conversations,
  activeConversationId,
  onNewChat,
  onSwitchConversation,
  onDeleteConversation,
  isOpen,
  onClose,
}) {
  return (
    <>
      <div className={`sidebar-overlay ${isOpen ? 'visible' : ''}`} onClick={onClose}></div>
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <div className="logo-icon"><Bot size={20} /></div>
            <h1>TrungHieuVipProLuxury</h1>
          </div>
          <button className="new-chat-btn" onClick={onNewChat} id="new-chat-btn">
            <Plus size={16} /> Cuộc trò chuyện mới
          </button>
        </div>

        <div className="sidebar-conversations">
          {conversations.length > 0 && (
            <div className="sidebar-section-title">Lịch sử trò chuyện</div>
          )}
          {conversations.map((conv) => (
            <div
              key={conv.id}
              className={`conversation-item ${conv.id === activeConversationId ? 'active' : ''}`}
              onClick={() => onSwitchConversation(conv.id)}
            >
              <span className="conv-icon"><MessageSquare size={16} /></span>
              <span className="conv-title">{conv.title}</span>
              <button
                className="conv-delete"
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteConversation(conv.id);
                }}
                title="Xóa"
              >
                <X size={14} />
              </button>
            </div>
          ))}
          {conversations.length === 0 && (
            <div style={{ padding: '16px', textAlign: 'center', color: 'var(--text-tertiary)', fontSize: 'var(--font-size-sm)' }}>
              Chưa có cuộc trò chuyện nào
            </div>
          )}
        </div>

        <div className="sidebar-footer">
          <div className="model-selector">
            <label>Model</label>
            <select defaultValue="google/gemini-2.0-flash-001" id="model-selector">
              <option value="google/gemini-2.0-flash-001">Gemini 2.0 Flash</option>
              <option value="meta-llama/llama-3-8b-instruct">Llama 3 8B</option>
              <option value="anthropic/claude-3-haiku">Claude 3 Haiku</option>
              <option value="openai/gpt-4o-mini">GPT-4o Mini</option>
              <option value="mistralai/mistral-7b-instruct">Mistral 7B</option>
            </select>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;

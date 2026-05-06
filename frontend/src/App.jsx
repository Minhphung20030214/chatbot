import { useState } from 'react';
import { useChat } from './hooks/useChat';
import Sidebar from './components/Sidebar';
import ChatWindow from './components/ChatWindow';
import ChatInput from './components/ChatInput';
import './App.css';

import { Menu } from 'lucide-react';

function App() {
  const {
    messages,
    isStreaming,
    conversationId,
    conversations,
    sendMessage,
    stopStreaming,
    newChat,
    switchConversation,
    deleteConversation,
  } = useChat();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleSuggestionClick = (text) => {
    sendMessage(text);
  };

  return (
    <div className="app">
      <Sidebar
        conversations={conversations}
        activeConversationId={conversationId}
        onNewChat={() => { newChat(); setSidebarOpen(false); }}
        onSwitchConversation={(id) => { switchConversation(id); setSidebarOpen(false); }}
        onDeleteConversation={deleteConversation}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="main-chat">
        <div className="chat-header">
          <button className="menu-toggle" onClick={() => setSidebarOpen(true)} id="menu-toggle">
            <Menu size={20} />
          </button>
          <div className="chat-header-info">
            <h2>Spring AI</h2>
            <p>Powered by Gemini + Spring Boot</p>
          </div>
        </div>

        <ChatWindow
          messages={messages}
          isStreaming={isStreaming}
          onSuggestionClick={handleSuggestionClick}
        />

        <ChatInput
          onSend={sendMessage}
          onStop={stopStreaming}
          isStreaming={isStreaming}
        />
      </main>
    </div>
  );
}

export default App;

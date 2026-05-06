package com.chatbot.dto;

public class ChatResponse {
    private String content;
    private String conversationId;

    public ChatResponse() {}

    public ChatResponse(String content, String conversationId) {
        this.content = content;
        this.conversationId = conversationId;
    }

    public String getContent() {
        return content;
    }

    public void setContent(String content) {
        this.content = content;
    }

    public String getConversationId() {
        return conversationId;
    }

    public void setConversationId(String conversationId) {
        this.conversationId = conversationId;
    }
}

import React from "react";
import ChatbotIcon from "./ChatbotIcon";

const ChatMessage = ({ chat, key }) => {
  return (
    <div
      key={key}
      className={`chat-${chat.role === "bot" ? "bot" : "user"}-message`}
    >
      {chat.role === "bot" && <ChatbotIcon />}
      <p className="message-text">{chat.text}</p>
    </div>
  );
};

export default ChatMessage;

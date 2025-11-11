import React, { useState } from "react";
import ChatbotIcon from "./components/ChatbotIcon";
import ChatForm from "./components/ChatForm";
import ChatMessage from "./components/ChatMessage";
import { GoogleGenAI } from "@google/genai";

const App = () => {
  const [chatHistory, setChatHistory] = useState([
    { role: "bot", text: "Hi there. How can i help?" },
  ]);

  const apiKey = import.meta.env.VITE_API_KEY;

  const ai = new GoogleGenAI({ apiKey: apiKey });

  //Getting response from gemini
  async function generateText(userText) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: userText,
      });
      console.log(response.text);
      setChatHistory((history) => [
        ...history,
        { role: "bot", text: response.text },
      ]);
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <div id="chatbot-container">
      <div className="chatbot-header-wrapper">
        <ChatbotIcon />
        <span>ChatBot</span>
      </div>

      <div className="chatbot-body-wrapper">
        {chatHistory.map((chat, index) => (
          <ChatMessage chat={chat} key={index} />
        ))}
      </div>

      <div className="chatbot-footer-wrapper">
        <ChatForm
          generateText={generateText}
          chatHistory={chatHistory}
          setChatHistory={setChatHistory}
        />
      </div>
    </div>
  );
};

export default App;

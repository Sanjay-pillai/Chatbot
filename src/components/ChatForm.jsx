/* eslint-disable no-unused-vars */
import React, { useEffect, useRef, useState } from "react";

const ChatForm = ({ generateText, chatHistory, setChatHistory }) => {
  const inputRef = useRef();

  const handleChange = (e) => {
    e.preventDefault();
    const searchText = inputRef.current?.value.trim();
    if (!searchText) return;
    console.log(searchText);
    inputRef.current.value = "";
    // setting user entered message
    setChatHistory((history) => [
      ...history,
      { role: "user", text: searchText },
    ]);

    //generate content
    generateText(searchText);
  };

  return (
    <form action="#" className="footer-form">
      <input
        type="text"
        ref={inputRef}
        className="user-input-field"
        placeholder="Message..."
        required
        onKeyDown={(event) => event.key == "Enter" && handleChange(event)}
      />

      <button type="button" className="submit-btn" onClick={handleChange}>
        <i className="fa-solid fa-arrow-right"></i>
      </button>
    </form>
  );
};

export default ChatForm;

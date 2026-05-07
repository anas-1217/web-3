import React, { useState, useEffect } from "react";
import "./ChatW.css";

function ChatW() {
  const [isOpen, setIsOpen] = useState(false); 
  const [messages, setMessages] = useState([]); 
  const [input, setInput] = useState('');

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const sendMessage = () => {
    if (input.trim() === '') return;

    
    setMessages([...messages, { sender: 'user', text: input }]);
    setInput('');

    setTimeout(() => {
      setMessages(prev => [
        ...prev,
        { sender: 'contact', text: 'This is a hardcoded reply!' }
      ]);
    }, 1000);
  };
  const initialMessages = [
    { sender: 'contact', text: 'welCOme.' },
    { sender: 'contact', text: 'start chat.' }
  ];
  useEffect(() => {
    setMessages(initialMessages);
  }, []); 

  return (
    <div>
      <button className="ab" onClick={toggleChat}>
        {isOpen ? 'Close Chat' : 'Open Chat'}
      </button>

      {isOpen && (
        <div className="chat">
          <div className="chat-header">Chat</div>

          <div className="chat-messages">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`chat-message ${msg.sender === 'user' ? 'right' : 'left'}`}
              >
                {msg.text}
              </div>
            ))}
          </div>

          <div className="chat-input">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Type a message..."
              onKeyDown={e => e.key === 'Enter' && sendMessage()}
            />
            <button onClick={sendMessage}>➤</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ChatW;
import React, { useState } from "react";
import { FaArrowUp } from "react-icons/fa";

function AIAssistant() {

    const [input, setInput] = useState("");
    const [messages, setMessages] = useState([]);

    const sendMessage = () => {
        if (input === "") return;

        setMessages([...messages, input]);
        setInput("");
    };

    return (
        <div className="ai-box">

            <h3>AI Assistant</h3>

            {/* Chat Area */}
            <div className="chat-area">
                {messages.map((msg, index) => (
                    <div key={index} className="message">
                        {msg}
                    </div>
                ))}
            </div>

            {/* Input Area */}
            <div className="input-area">
                <input
                    type="text"
                    placeholder="Describe interaction..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                />

                <button onClick={sendMessage}><FaArrowUp /></button>
            </div>

        </div>
    );
}

export default AIAssistant;
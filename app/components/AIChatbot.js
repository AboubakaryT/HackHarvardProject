"use client";

import { useState } from "react";
import axios from "axios";

export default function AIChatbot({ transactions }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    if (!input) return;

    setMessages([...messages, { sender: "user", text: input }]);

    try {
      const res = await axios.post("/api/chat", { message: input, transactions });
      setMessages([...messages, { sender: "user", text: input }, { sender: "ai", text: res.data.reply }]);
      setInput("");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <button
        className="fixed bottom-4 right-4 bg-blue-600 text-white px-4 py-2 rounded-full shadow-lg hover:bg-blue-700 z-50"
        onClick={() => setOpen(!open)}
      >Chat</button>

      {open && (
        <div className="fixed bottom-16 right-4 w-80 h-96 bg-white shadow-lg rounded-lg flex flex-col z-50">
          <div className="flex-1 p-2 overflow-y-auto">
            {messages.map((msg, idx) => (
              <div key={idx} className={msg.sender === "user" ? "text-right" : "text-left"}>
                <p className="inline-block bg-gray-100 rounded p-2 my-1">{msg.text}</p>
              </div>
            ))}
          </div>
          <div className="flex gap-2 p-2 border-t">
            <input
              className="flex-1 border rounded p-2"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Ask for advice..."
            />
            <button className="bg-blue-600 text-white px-4 rounded" onClick={sendMessage}>Send</button>
          </div>
        </div>
      )}
    </>
  );
}

import React, { useState, useRef, useEffect } from "react";

export default function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);

  const sendMessage = () => {
    onSendClick(input)
  };

  const cities = ['betul', 'bhopal'];

  const onSendClick = (inputMessage) => {

    if (!input.trim()) return;

    // Normalize to lowercase
    const lowerMsg = inputMessage.toLowerCase();

    // Find first matching city
    const foundCity = cities.find(city => lowerMsg.includes(city.toLowerCase()));

    if (foundCity) {
      setMessages((prev) => [
        ...prev,
        { text: input, sender: "user" },
        { text: "From where you are ?", sender: "bot" },
      ]);
    } else {
      setMessages((prev) => [
        ...prev,
        { text: input, sender: "user" },
        { text: "Sorry! I didn't get you.", sender: "bot" },
      ]);
    }
    setInput("");


  };


  useEffect(() => {
    const timeId = setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { text: "Where do you want to go ?", sender: "bot", },

      ]);
    }, 2000)
    const timeId2 = setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { text: "Hello! Welcome to trainopedia!", sender: "bot" },
      ]);
    }, 1000)

    return () => {
      clearTimeout(timeId)
      clearTimeout(timeId2)
    }
  }, [])


  // Auto-scroll to bottom on new message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);
  const [isLoading, setIsLoading] = useState(true)
  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="w-full max-w-md bg-white shadow-2xl rounded-2xl flex flex-col h-full">
        {/* Header */}
        <div className="bg-indigo-600 text-white p-4 font-semibold text-lg">
          ChatBot
        </div>

        {/* Messages (scrollable) */}
        <div className="flex-1 p-4 space-y-3 overflow-y-auto bg-gray-50">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"
                }`}
            >
              <div
                className={`px-4 py-2 rounded-2xl max-w-[70%] text-sm ${msg.sender === "user"
                  ? "bg-indigo-500 text-white rounded-br-none"
                  : "bg-gray-200 text-gray-900 rounded-bl-none"
                  }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} /> {/* scroll anchor */}
        </div>

        {/* Input (always fixed at bottom inside card) */}
        <div className="p-3 flex items-center border-t bg-white sticky bottom-0">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder="Type a message..."
            className="flex-1 border border-gray-300 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button
            onClick={sendMessage}
            className="ml-2 bg-indigo-600 text-white px-4 py-2 rounded-xl hover:bg-indigo-700 transition"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}


// import React from "react";

function TypingIndicator() {
  return (
    <div className="flex items-center space-x-1 p-2">
      <span className="sr-only">Typing...</span>
      <div className="h-2 w-2 bg-gray-400 rounded-full animate-bounce" />
      <div className="h-2 w-2 bg-gray-400 rounded-full animate-bounce [animation-delay:0.2s]" />
      <div className="h-2 w-2 bg-gray-400 rounded-full animate-bounce [animation-delay:0.4s]" />
    </div>
  );
}

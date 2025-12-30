import { useState } from "react";

import React from "react";


const Chatbox = ({ userName, randomUser }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const handleUserMessage = () => {
    if (input.trim() === "") return;
    setMessages([...messages, { text: input, sender: userName }]);
    setInput("");
  };

  const handleResponseMessage = () => {

    setMessages([...messages, { text: "Hello how are you?", sender: randomUser }]);
  };

  return (




    <div className="fixed inset-x-0 bottom-10 ">

      <div className="p-4  overflow-y-auto max-h-60 bg-[#FFFFFF] z-0 md:text-3xl md:max-h-96 lg:text-2xl lg:max-h-52 border border-solid border-[#E5E7EB] ">
        {messages.map((msg, index) => (
          <p key={index}>
            <strong>{msg.sender}:</strong> {msg.text}
          </p>
        ))}
      </div>


      <div className="bg-[#F1F8F4] text-left flex items-center lg:h-32  z-10 relative lg:ml-4  ">
        <span className="mr-4 font-semibold md:text-3xl lg:text-2xl">{userName}:</span>
        <textarea
          placeholder="Type your message..."
          className="border-none p-2 resize-none outline-none bg-[#F0F0F0] w-60 md:w-6xl md:h-28 md:text-3xl lg:w-[1800px] lg:h-24 text-[#1F2937] placeholder-[#9CA3AF]"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        ></textarea>
        <div className=" md:flex md:flex-col  md:items-end md:w-full lg:mr-10 lg:flex-row lg:items-center ">
          <button
            onClick={handleUserMessage}
            className="px-6 py-1 bg-[#4CAF50] mb-2 text-[#FFFFFF] ml-3 rounded-full hover:bg-[#388E3C] md:px-14 md:py-3 md:text-3xl lg:px-16 lg:py-2"
          >
            Send
          </button>
          <button
            onClick={handleResponseMessage}
            className="px-4 py-1 bg-[#6B7280] hover:bg-[#4B5563] text-[#FFFFFF] ml-3 rounded-full md:px-10 md:py-3 md:text-3xl lg:px-12 lg:py-2"
          >
            Receive
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chatbox;
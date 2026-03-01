import { useState } from "react";
import "./FloatingChatbot.css";

type Message = {
  role: "system" | "assistant" | "user";
  content: string;
};

export default function FloatingChatbot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hi 👋 I am BookBot! Tell me which city in India you want a hotel in.",
    },
  ]);

  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      role: "user",
      content: input,
    };

    const updatedMessages = [
      {
        role: "system",
        content:
          "You are BookBot, an AI hotel booking assistant for India. Suggest hotels based on city and budget. Keep replies short.",
      },
      ...messages,
      userMessage,
    ];

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("http://127.0.0.1:5000/chat",  {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedMessages),
      });

      if (!response.ok) {
        throw new Error("Server not responding");
      }

      const data = await response.json();

      if (data && data.message) {
        setMessages((prev) => [...prev, data.message]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: "⚠ Something went wrong. Please try again.",
          },
        ]);
      }
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "⚠ Unable to connect to server. Make sure backend is running.",
        },
      ]);
    }

    setIsLoading(false);
  };

  return (
    <aside className="chatbot-full">
      {/* Header */}
      <div className="chat-header-full">
        <div className="robot-avatar">
          <div className="eye left" />
          <div className="eye right" />
        </div>
        <div>
          <strong>BookBot</strong>
          <p>AI Hotel Assistant</p>
        </div>
      </div>

      {/* Chat Body */}
      <div className="chat-body-full">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`chat-msg ${
              msg.role === "assistant" ? "bot" : "user"
            }`}
          >
            {msg.content}
          </div>
        ))}

        {isLoading && (
          <div className="chat-msg bot typing">
            <span />
            <span />
            <span />
          </div>
        )}
      </div>

      {/* Input */}
      <div className="chat-input-full">
        <input
          type="text"
          placeholder="Ask for hotels in Delhi, Mumbai, Jaipur..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </aside>
  );
}
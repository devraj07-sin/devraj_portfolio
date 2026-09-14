"use client";

import { useState } from "react";
import {
  Bot,
  X,
  Send,
  Sparkles,
  User,
  Briefcase,
  Code2,
  Mail,
  FileText,
} from "lucide-react";

type Message = {
  role: "bot" | "user";
  text: string;
};

const quickQuestions = [
  {
    label: "Projects",
    icon: Briefcase,
    question: "Tell me about Devraj's projects.",
  },
  {
    label: "Skills",
    icon: Code2,
    question: "What are Devraj's main skills?",
  },
  {
    label: "Experience",
    icon: FileText,
    question: "Tell me about Devraj's experience.",
  },
  {
    label: "Contact",
    icon: Mail,
    question: "How can I contact Devraj?",
  },
];

function getBotResponse(question: string) {
  const q = question.toLowerCase();

  if (
    q.includes("project") ||
    q.includes("projects") ||
    q.includes("work")
  ) {
    return "Devraj has built projects across Data Science, Machine Learning, NLP, Financial Analytics and Web Development. His major projects include the N100 Financial Intelligence Platform, Mutual Fund Analytics, Fake News Detection, Customer Churn Prediction, Customer Segmentation, Sales Forecasting and Zomato Rating Prediction.";
  }

  if (
    q.includes("skill") ||
    q.includes("technology") ||
    q.includes("tech stack")
  ) {
    return "Devraj works with Python, SQL, Power BI, Excel, Pandas, NumPy, Scikit-Learn, Machine Learning, React, Next.js, TypeScript, Tailwind CSS, Git, GitHub, Firebase and Streamlit.";
  }

  if (
    q.includes("experience") ||
    q.includes("internship") ||
    q.includes("intern")
  ) {
    return "Devraj worked as a Data Analyst Intern at Bluestock Fintech in 2026, where he worked on the Mutual Fund Analytics Capstone Project involving data ingestion, cleaning, SQL database design and dashboard development. He has also built multiple end-to-end Data Science projects.";
  }

  if (
    q.includes("contact") ||
    q.includes("email") ||
    q.includes("reach")
  ) {
    return "You can contact Devraj at devraj07cho@gmail.com. You can also connect with him on LinkedIn through the Contact section of this portfolio.";
  }

  if (
    q.includes("n100") ||
    q.includes("financial") ||
    q.includes("nifty")
  ) {
    return "The N100 Financial Intelligence Platform is an end-to-end financial analytics project built around NIFTY 100 companies using Python, SQL, SQLite, Streamlit and Power BI. It includes financial ratios, market-cap analysis, peer comparison, sector analytics, valuation and dashboards.";
  }

  if (
    q.includes("about") ||
    q.includes("who is devraj") ||
    q.includes("who are you")
  ) {
    return "Devraj Singh Chouhan is a Data Scientist and AI-focused developer passionate about Artificial Intelligence, Machine Learning, Data Science and Full Stack Development. He enjoys turning data and ideas into useful products.";
  }

  if (q.includes("resume") || q.includes("cv")) {
    return "You can view or download Devraj's resume using the 'Download Resume' button in the Hero section.";
  }

  if (q.includes("hello") || q.includes("hi") || q.includes("hey")) {
    return "Hey! 👋 I'm Devraj's AI assistant. Ask me about his projects, skills, experience or how to contact him.";
  }

  return "I can help you learn about Devraj's projects, skills, experience, N100 financial platform, resume or contact information. Try asking one of those!";
}

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);

  const [messages, setMessages] = useState<Message[]>([
    {
      role: "bot",
      text: "Hi! 👋 I'm Devraj's AI assistant. Ask me about his projects, skills, experience or anything else about his portfolio.",
    },
  ]);

  const [input, setInput] = useState("");

  const sendMessage = (text?: string) => {
    const message = (text ?? input).trim();

    if (!message) return;

    const botResponse = getBotResponse(message);

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        text: message,
      },
      {
        role: "bot",
        text: botResponse,
      },
    ]);

    setInput("");
  };

  return (
    <>
      {/* Floating Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-[60] group"
          aria-label="Open Devraj AI"
        >
          <div className="absolute inset-0 rounded-full bg-cyan-400/30 blur-xl group-hover:bg-cyan-400/50 transition-all" />

          <div className="relative w-14 h-14 rounded-full bg-cyan-400 text-black flex items-center justify-center shadow-[0_0_30px_rgba(34,211,238,0.35)] group-hover:scale-110 transition-transform duration-300">
            <Bot size={25} />

            <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-black" />
          </div>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-[60] w-[calc(100vw-32px)] max-w-[390px] h-[570px] flex flex-col overflow-hidden rounded-3xl border border-cyan-400/20 bg-[#080808]/95 backdrop-blur-2xl shadow-[0_20px_80px_rgba(0,0,0,0.7),0_0_40px_rgba(34,211,238,0.08)]">
          
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 bg-white/[0.03]">
            <div className="flex items-center gap-3">
              <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-cyan-400/10 border border-cyan-400/20">
                <Bot size={20} className="text-cyan-400" />

                <span className="absolute -right-1 -bottom-1 w-3 h-3 rounded-full bg-green-400 border-2 border-[#080808]" />
              </div>

              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="font-semibold text-white">
                    Devraj AI
                  </h3>
                  <Sparkles size={14} className="text-cyan-400" />
                </div>

                <p className="text-xs text-gray-500">
                  Portfolio Assistant
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="w-9 h-9 flex items-center justify-center rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition"
              aria-label="Close chatbot"
            >
              <X size={19} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-5 space-y-4 scrollbar-thin scrollbar-thumb-white/10">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex gap-2.5 ${
                  message.role === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                {message.role === "bot" && (
                  <div className="shrink-0 w-8 h-8 rounded-lg bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center">
                    <Bot size={15} className="text-cyan-400" />
                  </div>
                )}

                <div
                  className={`max-w-[82%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                    message.role === "user"
                      ? "bg-cyan-400 text-black rounded-br-md"
                      : "bg-white/[0.06] border border-white/10 text-gray-300 rounded-bl-md"
                  }`}
                >
                  {message.text}
                </div>

                {message.role === "user" && (
                  <div className="shrink-0 w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                    <User size={15} className="text-gray-300" />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Quick Questions */}
          <div className="px-4 pb-3">
            <div className="flex gap-2 overflow-x-auto pb-1">
              {quickQuestions.map((item) => {
                const Icon = item.icon;

                return (
                  <button
                    key={item.label}
                    onClick={() => sendMessage(item.question)}
                    className="shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-full border border-white/10 bg-white/[0.03] text-xs text-gray-400 hover:text-cyan-400 hover:border-cyan-400/30 transition"
                  >
                    <Icon size={13} />
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Input */}
          <div className="p-4 border-t border-white/10 bg-white/[0.02]">
            <div className="flex items-center gap-2 p-1.5 rounded-2xl border border-white/10 bg-black/60 focus-within:border-cyan-400/30 transition">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    sendMessage();
                  }
                }}
                placeholder="Ask about Devraj..."
                className="flex-1 bg-transparent px-3 py-2 text-sm text-white placeholder:text-gray-600 outline-none"
              />

              <button
                onClick={() => sendMessage()}
                disabled={!input.trim()}
                className="w-9 h-9 rounded-xl flex items-center justify-center bg-cyan-400 text-black disabled:opacity-30 disabled:cursor-not-allowed hover:bg-cyan-300 transition"
                aria-label="Send message"
              >
                <Send size={16} />
              </button>
            </div>

            <p className="text-[10px] text-gray-600 text-center mt-2">
            Ask me about Devraj&apos;s portfolio
            </p>
          </div>
        </div>
      )}
    </>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";

export default function AIChat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const messagesEndRef = useRef(null);

  // Scroll down when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
    });
  }, [messages, loading]);

  // Send message to MegAI API
  async function sendMessage(event) {
    event?.preventDefault();

    const text = input.trim();

    if (!text || loading || text.length > 4000) {
      return;
    }

    const userMessage = {
      role: "user",
      content: text,
    };

    const updatedMessages = [
      ...messages,
      userMessage,
    ];

    setMessages(updatedMessages);
    setInput("");
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: updatedMessages.slice(-12),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Failed to get AI response."
        );
      }

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content: data.reply,
        },
      ]);
    } catch (err) {
      setError(
        err.message || "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  // Start a new conversation
  function newChat() {
    if (loading) return;

    setMessages([]);
    setInput("");
    setError("");
  }

  // Suggested questions
  const suggestions = [
    "Explain Hong Kong contract law",
    "What are my rights as a tenant?",
    "Help me understand a legal term",
  ];

  return (
    <div className="flex h-[650px] min-h-0 w-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl">

      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4">

        <div className="flex items-center gap-3">

          {/* AI Icon */}
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#102C52] to-blue-600 text-2xl text-white shadow-md">
            ✦
          </div>

          <div>
            <h2 className="text-lg font-bold text-gray-900">
              MegAI Assistant
            </h2>

            <p className="text-xs text-gray-500">
              Powered by Alibaba Qwen3.8-27B
            </p>
          </div>
        </div>

        {/* New Chat Button */}
        <button
          type="button"
          onClick={newChat}
          disabled={loading}
          className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-100 disabled:opacity-50"
        >
          + New Chat
        </button>
      </div>

      {/* Chat Messages */}
      <div
        role="log"
        aria-label="MegAI conversation"
        aria-live="polite"
        className="min-h-0 flex-1 space-y-5 overflow-y-auto bg-[#F8FAFC] px-5 py-6"
      >

        {/* Welcome Screen */}
        {messages.length === 0 && (
          <div className="flex h-full flex-col items-center justify-center text-center">

            <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-[#102C52] to-blue-600 text-4xl text-white shadow-lg">
              ✦
            </div>

            <h3 className="text-2xl font-bold text-gray-900">
              Welcome to MegAI
            </h3>

            <p className="mt-3 max-w-md text-sm leading-relaxed text-gray-500">
              Your AI-powered legal research assistant.
              Ask questions about Hong Kong law,
              contracts, and legal concepts.
            </p>

            {/* Suggested Questions */}
            <div className="mt-7 flex max-w-md flex-wrap justify-center gap-2">
              {suggestions.map((question) => (
                <button
                  type="button"
                  key={question}
                  onClick={() => setInput(question)}
                  className="rounded-full border border-gray-200 bg-white px-4 py-2 text-xs font-medium text-gray-600 transition hover:border-blue-300 hover:bg-blue-50"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Conversation */}
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex ${
              message.role === "user"
                ? "justify-end"
                : "justify-start"
            }`}
          >
            <div
              className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-5 py-3 text-sm leading-relaxed ${
                message.role === "user"
                  ? "rounded-br-md bg-[#102C52] text-white"
                  : "rounded-bl-md border border-gray-200 bg-white text-gray-800 shadow-sm"
              }`}
            >
              {message.content}
            </div>
          </div>
        ))}

        {/* AI Thinking */}
        {loading && (
          <div className="flex justify-start">
            <div className="rounded-2xl border border-gray-200 bg-white px-5 py-3 text-sm text-gray-500 shadow-sm">
              <span className="animate-pulse">
                MegAI is thinking...
              </span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Error Message */}
      {error && (
        <div
          role="alert"
          className="border-t border-red-100 bg-red-50 px-5 py-3 text-sm text-red-600"
        >
          {error}
        </div>
      )}

      {/* Chat Input */}
      <form
        onSubmit={sendMessage}
        className="border-t border-gray-200 bg-white p-5"
      >
        <div className="flex items-end gap-3 rounded-xl border border-gray-200 bg-gray-50 p-3 transition focus-within:border-blue-400">

          <textarea
            value={input}
            onChange={(event) =>
              setInput(event.target.value)
            }
            onKeyDown={(event) => {
              if (
                event.key === "Enter" &&
                !event.shiftKey &&
                !event.nativeEvent.isComposing
              ) {
                event.preventDefault();
                event.currentTarget.form?.requestSubmit();
              }
            }}
            rows={2}
            maxLength={4000}
            placeholder="Ask MegAI anything..."
            className="max-h-32 min-h-12 flex-1 resize-none bg-transparent text-sm text-gray-900 outline-none placeholder:text-gray-400"
          />

          {/* Send Button */}
          <button
            type="submit"
            disabled={!input.trim() || loading}
            aria-label="Send message"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#102C52] text-xl text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            ↑
          </button>
        </div>

        {/* Disclaimer */}
        <p className="mt-3 text-center text-[11px] text-gray-400">
          MegAI can make mistakes. Verify important
          legal information independently.
        </p>
      </form>
    </div>
  );
}

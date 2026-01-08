"use client";

import ChatInput from "#/components/chat-input";
import Navbar from "#/components/navbar";
import ChatList from "#/components/chat-list";
import { useEffect, useRef, useState } from "react";
import { ChatItem } from "#/types/chat";

export default function Page() {
  const [chats, setChats] = useState<ChatItem[]>([]);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSendChat = async (message: string) => {
    if (!message.trim()) {
      return;
    }

    setChats((prevChats) => [
      ...prevChats,
      { from: "user", message },
      { from: "bot", message: "Generating..." },
    ]);

    try {
      setIsLoading(true);
      const res = await fetch("/api/chat", {
        method: "POST",
        body: JSON.stringify({ message }),
      });

      const reader = res.body?.getReader();

      const decoder = new TextDecoder();

      let aiMessage = "";
      let sseBuffer = "";

      while (true) {
        const { done, value } = await reader!.read();
        if (done) break;

        sseBuffer += decoder.decode(value);

        const lines = sseBuffer.split("\n");
        sseBuffer = lines.pop()!;

        for (const line of lines) {
          if (!line.startsWith("data:")) continue;

          const payload = line.replace("data:", "").trim();
          if (payload === "[DONE]") return;

          aiMessage += JSON.parse(payload);
        }

        setChats((prev) => {
          const last = prev[prev.length - 1];
          if (last.from === "bot") {
            return [...prev.slice(0, -1), { ...last, message: aiMessage }];
          }
          return prev;
        });
      }
    } catch (err) {
      console.log("Error:", err);
      setChats((prev) => {
        const last = prev[prev.length - 1];
        if (last.from === "bot") {
          return [
            ...prev.slice(0, -1),
            { ...last, message: "Error generating response, please try again" },
          ];
        }
        return prev;
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (chatContainerRef.current) {
      window.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [chats]);
  return (
    <div
      ref={chatContainerRef}
      className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col relative"
    >
      <Navbar />

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 flex flex-col flex-1 w-full">
        {chats.length === 0 && (
          <p className="flex-1 flex items-center justify-center text-gray-500">
            No chats yet. Start the conversation!
          </p>
        )}
        <ChatList chats={chats} />
      </main>

      <ChatInput onSendChat={handleSendChat} isLoading={isLoading} />
    </div>
  );
}

"use client";

import ChatInput from "#/components/chat-input";
import Navbar from "#/components/navbar";
import ChatList from "#/components/chat-list";
import { useState } from "react";
import { ChatItem } from "#/types/chat";

export default function Page() {
  const [chats, setChats] = useState<ChatItem[]>([
    { from: "user", message: "Halo! Ada yang bisa saya bantu?" },
    {
      from: "bot",
      message: `Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
		Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, 
		when an unknown printer took a galley of type and scrambled it to make a type specimen book. 
		It has survived not only five centuries, but also the leap into electronic typesetting, 
		remaining essentially unchanged. 
		It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, 
		and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.`,
    },
  ]);

  const handleSendChat = (message: string) => {
    if (!message.trim()) {
      return;
    }

    setChats([...chats, { from: "user", message }]);
  };
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col relative">
      <Navbar />

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 flex flex-col flex-1 w-full">
        <ChatList chats={chats} />
      </main>
      <ChatInput onSendChat={handleSendChat} />
    </div>
  );
}

"use client";

import { ChatItem } from "#/types/chat";
import Markdown from "react-markdown";
import { Text } from "@repo/shared-ui/components";

export interface ChatListProps {
  chats: ChatItem[];
}

export default function ChatList({ chats }: ChatListProps) {
  return (
    <div className="flex-1 flex flex-col">
      {chats.map((chat, index) => (
        <div
          key={index}
          className={`mb-4 p-4 rounded-lg ${
            chat.from === "user" ? "bg-blue-100 self-end" : "self-start"
          }`}
        >
          {chat.from === "user" ? (
            <p className="text-gray-800">{chat.message}</p>
          ) : (
            <Markdown>{chat.message}</Markdown>
          )}
        </div>
      ))}
    </div>
  );
}

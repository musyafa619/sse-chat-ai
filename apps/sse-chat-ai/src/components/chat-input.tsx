"use client";

import { Button, Input } from "@repo/shared-ui/components";
import { useState } from "react";

interface ChatInputProps {
  onSendChat: (message: string) => void;
  isLoading?: boolean;
}

export default function ChatInput({ onSendChat, isLoading }: ChatInputProps) {
  const [message, setMessage] = useState("");

  const handleSendChat = () => {
    onSendChat(message);
    setMessage("");
  };

  return (
    <div className="bg-gray-50 sticky bottom-0 z-10 h-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex gap-2 ">
        <Input
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              handleSendChat();
            }
          }}
          placeholder="Type your message here..."
          containerClassName="flex-1"
        />
        <Button isLoading={isLoading} disabled={!message.trim()} onClick={handleSendChat}>
          Send
        </Button>
      </div>
    </div>
  );
}

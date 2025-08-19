import type { Message } from "./message.types";

export type ChatInput = {
  messages: Message[];
  currentUserId: string;
  readAt?: string;
};

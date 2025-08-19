import type { Message } from "./message.types";

export type Bubble = {
  authorId: string;
  messages: Message[];
};

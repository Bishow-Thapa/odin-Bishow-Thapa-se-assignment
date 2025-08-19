import type { Bubble, Message } from "../../types";

export function sortMessages(messages: Message[]): Message[] {
  return [...messages].sort((a, b) => {
    const t1 = new Date(a.createdAt).getTime();
    const t2 = new Date(b.createdAt).getTime();
    return t1 === t2 ? a.id.localeCompare(b.id) : t1 - t2;
  });
}

export function groupMessagesIntoBubbles(messages: Message[]): Bubble[] {
  const bubbles: Bubble[] = [];
  let lastBubble: Bubble | null = null;

  for (const msg of messages) {
    const msgTime = new Date(msg.createdAt).getTime();

    if (
      lastBubble &&
      lastBubble.authorId === msg.authorId &&
      msgTime - new Date(lastBubble.messages.at(-1)!.createdAt).getTime() <=
        2 * 60 * 1000
    ) {
      lastBubble = {
        authorId: lastBubble.authorId,
        messages: [...lastBubble.messages, msg],
      };
    } else {
      if (lastBubble) {
        bubbles.push(lastBubble);
      }
      lastBubble = { authorId: msg.authorId, messages: [msg] };
    }
  }

  if (lastBubble) {
    bubbles.push(lastBubble);
  }

  return bubbles;
}

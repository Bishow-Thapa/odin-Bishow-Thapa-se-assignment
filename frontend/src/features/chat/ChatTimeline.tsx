import React from "react";
// TYPES
import type { ChatInput } from "../../types";
// COMPONENTS
import MessageBubble from "./MessageBubble";
import DayDivider from "./DayDivider";
import UnreadDivider from "./UnreadDivider";

import {
  sortMessages,
  groupMessagesIntoBubbles,
} from "../../shared/utils/chatUtils";
import { getDayKey } from "../../shared/utils/dateUtils";

export default function ChatTimeline({
  messages,
  currentUserId,
  readAt,
}: ChatInput) {
  const elements: React.ReactNode[] = [];

  const sortedMessages = sortMessages(messages);
  const bubbles = groupMessagesIntoBubbles(sortedMessages);

  let lastDay: string | null = null;
  let unreadInserted = false;
  const readTime = readAt ? new Date(readAt).getTime() : null;

  for (const bubble of bubbles) {
    const firstMsg = bubble.messages[0];
    const msgTime = new Date(firstMsg.createdAt);

    const dayKey = getDayKey(msgTime);

    if (lastDay !== dayKey) {
      elements.push(<DayDivider key={`day-${dayKey}`} date={msgTime} />);
      lastDay = dayKey;
    }

    if (!unreadInserted && readTime && msgTime.getTime() > readTime) {
      elements.push(<UnreadDivider key="unread" />);
      unreadInserted = true;
    }

    elements.push(
      <MessageBubble
        key={bubble.messages[0].id}
        bubble={bubble}
        currentUserId={currentUserId}
      />
    );
  }

  return <div className="chat-timeline">{elements}</div>;
}

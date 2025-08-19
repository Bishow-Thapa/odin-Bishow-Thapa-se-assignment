import type { Bubble } from "../../types";

export default function MessageBubble({
  bubble,
  currentUserId,
}: {
  bubble: Bubble;
  currentUserId: string;
}) {
  const isMe = bubble.authorId === currentUserId;

  return (
    <div
      className={`bubble ${isMe ? "me" : "other"}`}
      style={{
        textAlign: isMe ? "right" : "left",
        margin: "8px 0",
        padding: "6px 10px",
        border: "1px solid #ddd",
        borderRadius: "8px",
        background: isMe ? "#1b66d6ff" : "#000000",
      }}
    >
      {bubble.messages.map((m) => (
        <div key={m.id}>{m.text}</div>
      ))}
    </div>
  );
}

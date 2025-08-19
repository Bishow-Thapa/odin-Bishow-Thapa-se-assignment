import "./App.css";
import ChatTimeline from "./features/chat/ChatTimeline";

const chatData = {
  currentUserId: "u1",
  readAt: "2025-06-12T09:10:00Z",
  messages: [
    { id: "m1", authorId: "u2", text: "hi", createdAt: "2025-06-12T09:00:00Z" },
    {
      id: "m2",
      authorId: "u2",
      text: "you there?",
      createdAt: "2025-06-12T09:01:15Z",
    },
    {
      id: "m3",
      authorId: "u1",
      text: "yep",
      createdAt: "2025-06-12T09:12:00Z",
    },
    {
      id: "m4",
      authorId: "u2",
      text: "cool",
      createdAt: "2025-06-13T07:00:00Z",
    },
  ],
};

function App() {
  return (
    <>
      <ChatTimeline
        messages={chatData.messages}
        currentUserId={chatData.currentUserId}
        readAt={chatData.readAt}
      />
    </>
  );
}

export default App;

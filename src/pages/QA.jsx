import ChatBox from "../components/ChatBox";

export default function QA() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Ask Questions</h1>
      <ChatBox endpoint="qa" />
    </div>
  );
}

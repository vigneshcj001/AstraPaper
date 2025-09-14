import ChatBox from "../components/ChatBox";

export default function Summarize() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Summarize Research</h1>
      <ChatBox endpoint="summarize" />
    </div>
  );
}

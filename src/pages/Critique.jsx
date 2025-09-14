import ChatBox from "../components/ChatBox";

export default function Critique() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Critique Research</h1>
      <ChatBox endpoint="critique" />
    </div>
  );
}

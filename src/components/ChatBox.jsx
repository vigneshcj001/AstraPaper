import { useState } from "react";
import api from "../api/client";

export default function ChatBox({ endpoint }) {
  const [input, setInput] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post(`/${endpoint}/`, {
        text: input,
        question: input,
      });
      setResponse(res.data.response || res.data.answer || "No response");
    } catch (error) {
      setResponse("⚠️ Error: Could not connect to backend.");
    }
    setLoading(false);
  };

  return (
    <div className="p-4">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          className="border p-2 flex-1 rounded"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter your text or question..."
        />
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded"
          disabled={loading}
        >
          {loading ? "..." : "Send"}
        </button>
      </form>

      {response && (
        <div className="mt-4 p-3 bg-gray-100 rounded text-gray-800 whitespace-pre-line">
          {response}
        </div>
      )}
    </div>
  );
}

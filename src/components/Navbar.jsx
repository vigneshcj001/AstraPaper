import { Link } from "react-router";

export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white p-4 flex gap-6">
      <Link to="/" className="hover:text-blue-400">Home</Link>
      <Link to="/summarize" className="hover:text-blue-400">Summarize</Link>
      <Link to="/critique" className="hover:text-blue-400">Critique</Link>
      <Link to="/qa" className="hover:text-blue-400">Q&A</Link>
      <Link to="/generate" className="hover:text-blue-400">Generate</Link>
    </nav>
  );
}

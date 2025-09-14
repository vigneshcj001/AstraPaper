import { BrowserRouter, Routes, Route } from "react-router";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Summarize from "./pages/Summarize";
import Critique from "./pages/Critique";
import QA from "./pages/QA";
import Generate from "./pages/Generate";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/summarize" element={<Summarize />} />
        <Route path="/critique" element={<Critique />} />
        <Route path="/qa" element={<QA />} />
        <Route path="/generate" element={<Generate />} />
      </Routes>
    </BrowserRouter>
  );
}

import React, { useState } from "react";
import { User, AtSign, MessageSquare } from "lucide-react";

const MAX_CHARS = 400;

export default function Footer() {
  const [form, setForm] = useState({ name: "", discord: "", question: "" });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    if (field === "question" && value.length > MAX_CHARS) return;
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    if (!form.name.trim() || !form.discord.trim() || !form.question.trim()) {
      setError("Please fill out every field before sending.");
      return;
    }
    setError("");
    setSubmitted(true);
    // Replace with a real API call, e.g.:
    // fetch("/api/contact", { method: "POST", body: JSON.stringify(form) });
    setTimeout(() => setSubmitted(false), 3000);
    setForm({ name: "", discord: "", question: "" });
  };

  return (
    <section className="bg-black px-4 py-10">
      <div className="max-w-5xl mx-auto bg-neutral-900 rounded-2xl grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
        {/* Left column */}
        <div className="flex flex-col justify-center">
          <h2 className="text-3xl sm:text-4xl font-black uppercase text-gray-200 leading-tight tracking-tight">
            Questions? No problem, we have the answers
          </h2>
          <p className="mt-4 text-gray-300">Just ping us, feel free!</p>
          <p className="mt-3 text-gray-500">...</p>
          <p className="mt-3 text-gray-300">
            Or read our FAQ. Who knows, maybe you can find answer by yourself
          </p>
          <button className="mt-6 self-start px-5 py-2.5 border border-gray-500 rounded-md text-xs font-bold italic text-gray-200 hover:bg-neutral-800 transition-colors">
            Go to FAQ
          </button>
        </div>

        {/* Right column - form */}
        <div className="bg-neutral-950/60 rounded-xl p-6">
          <h3 className="text-2xl font-bold text-[#f1a10d] mb-4">Contact us</h3>

          <label className="block text-xs text-gray-400 mb-1">Name</label>
          <div className="flex items-center gap-2 bg-neutral-800 rounded-md px-3 py-2 mb-4">
            <User size={16} className="text-gray-500 shrink-0" />
            <input
              type="text"
              placeholder="John Doe"
              value={form.name}
              onChange={handleChange("name")}
              className="bg-transparent outline-none text-sm text-gray-200 placeholder-gray-500 w-full"
            />
          </div>

          <label className="block text-xs text-gray-400 mb-1">Discord username</label>
          <div className="flex items-center gap-2 bg-neutral-800 rounded-md px-3 py-2 mb-4">
            <AtSign size={16} className="text-gray-500 shrink-0" />
            <input
              type="text"
              placeholder="@fluffymonkey"
              value={form.discord}
              onChange={handleChange("discord")}
              className="bg-transparent outline-none text-sm text-gray-200 placeholder-gray-500 w-full"
            />
          </div>

          <label className="block text-xs text-gray-400 mb-1">Your question</label>
          <div className="bg-neutral-800 rounded-md px-3 py-2 mb-1">
            <div className="flex items-start gap-2">
              <MessageSquare size={16} className="text-gray-500 shrink-0 mt-0.5" />
              <textarea
                placeholder="Drop some lines here"
                value={form.question}
                onChange={handleChange("question")}
                rows={4}
                className="bg-transparent outline-none text-sm text-gray-200 placeholder-gray-500 w-full resize-none"
              />
            </div>
            <div className="text-right text-[11px] text-gray-500">
              {form.question.length}/{MAX_CHARS}
            </div>
          </div>

          {error && <p className="text-xs text-red-500 mb-2">{error}</p>}
          {submitted && (
            <p className="text-xs text-green-500 mb-2">
              Thanks! Your message has been sent.
            </p>
          )}

          <button
            onClick={handleSubmit}
            className="mt-3 w-full py-3 rounded-md bg-purple-600 hover:bg-purple-500 transition-colors text-sm font-bold italic text-white"
          >
            Send
          </button>
        </div>
      </div>
    </section>
  );
}
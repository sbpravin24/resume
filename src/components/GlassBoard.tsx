import React, { useState, useEffect } from "react";
import { MessageBoardNote } from "../types";
import { Plus, Trash2, Pin, Smile, MessageSquareQuote } from "lucide-react";

export default function GlassBoard() {
  const [notes, setNotes] = useState<MessageBoardNote[]>([]);
  const [name, setName] = useState<string>("");
  const [company, setCompany] = useState<string>("");
  const [text, setText] = useState<string>("");
  const [colorIdx, setColorIdx] = useState<number>(0);

  const colors = [
    { bg: "bg-cyan-500/10 border-cyan-400/30 text-cyan-200 shadow-cyan-500/5", glow: "shadow-cyan-400/20" },
    { bg: "bg-pink-500/10 border-pink-400/30 text-pink-200 shadow-pink-500/5", glow: "shadow-pink-400/20" },
    { bg: "bg-emerald-500/10 border-emerald-400/30 text-emerald-200 shadow-emerald-500/5", glow: "shadow-emerald-400/20" },
    { bg: "bg-amber-500/10 border-amber-400/30 text-amber-200 shadow-amber-500/5", glow: "shadow-amber-400/20" },
  ];

  useEffect(() => {
    const saved = localStorage.getItem("glass_board_notes");
    if (saved) {
      try {
        setNotes(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    } else {
      // Seed notes
      const initial: MessageBoardNote[] = [
        {
          id: "seed-1",
          senderName: "Marcus Vance",
          company: "Higgsfield Creative Director",
          text: "Pravin's work on our fluid motion keyframe editor was spectacular! Absolute attention to visual smoothness and modular component pipelines.",
          date: "July 2, 2026",
          colorIndex: 0
        },
        {
          id: "seed-2",
          senderName: "Evelyn Ross",
          company: "Principal PM @ Vertex Solutions",
          text: "The Gemini Workspace automation swarms Pravin designed are exceptionally stable. He is the ultimate engineer for both front-end aesthetics and backend security.",
          date: "June 28, 2026",
          colorIndex: 2
        }
      ];
      setNotes(initial);
      localStorage.setItem("glass_board_notes", JSON.stringify(initial));
    }
  }, []);

  const saveNotes = (updated: MessageBoardNote[]) => {
    setNotes(updated);
    localStorage.setItem("glass_board_notes", JSON.stringify(updated));
  };

  const handlePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) return;

    const newNote: MessageBoardNote = {
      id: "note-" + Date.now(),
      senderName: name,
      company: company || "Independent Creator",
      text,
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      colorIndex: colorIdx,
    };

    const updated = [newNote, ...notes];
    saveNotes(updated);

    setName("");
    setCompany("");
    setText("");
    setColorIdx(Math.floor(Math.random() * colors.length));
  };

  const handleDelete = (id: string) => {
    const updated = notes.filter((n) => n.id !== id);
    saveNotes(updated);
  };

  return (
    <div className="w-full flex flex-col lg:flex-row gap-6 p-6 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl relative">
      {/* Glossy line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      {/* Note Creator Form Card */}
      <div className="w-full lg:w-80 p-5 bg-white/5 border border-white/10 rounded-2xl flex flex-col gap-4 shadow-xl">
        <div className="flex items-center gap-2 mb-1">
          <MessageSquareQuote className="w-4.5 h-4.5 text-blue-400" />
          <h4 className="text-xs font-mono font-bold text-white tracking-widest uppercase">
            RECRUITER BOARD
          </h4>
        </div>
        <p className="text-[10px] text-neutral-400 font-mono leading-relaxed">
          Are you visiting Pravin's portfolio? Leave a transparent glass note to say hello, ask a question, or log a reference!
        </p>

        <form onSubmit={handlePost} className="space-y-3.5">
          <div>
            <label className="block text-[9px] text-neutral-400 font-mono uppercase mb-1">Your Name *</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Sarah Connor"
              className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-400 font-sans"
            />
          </div>

          <div>
            <label className="block text-[9px] text-neutral-400 font-mono uppercase mb-1">Company / Team</label>
            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="e.g. SpaceX, Stripe, Google"
              className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-400 font-sans"
            />
          </div>

          <div>
            <label className="block text-[9px] text-neutral-400 font-mono uppercase mb-1">Message *</label>
            <textarea
              required
              rows={3}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type your message, query, or team reference..."
              className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-blue-400 font-sans resize-none"
            />
          </div>

          {/* Color Selector */}
          <div>
            <label className="block text-[9px] text-neutral-400 font-mono uppercase mb-1.5">Glass Border Theme</label>
            <div className="flex gap-2">
              {colors.map((c, idx) => {
                const colorLabel = ["Cyan", "Pink", "Emerald", "Amber"][idx];
                const ringStyle = colorIdx === idx ? "ring-2 ring-white/60 scale-110" : "opacity-75 hover:opacity-100";
                const dotColor = ["bg-cyan-400", "bg-pink-400", "bg-emerald-400", "bg-amber-400"][idx];
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setColorIdx(idx)}
                    title={colorLabel}
                    className={`w-6 h-6 rounded-full ${dotColor} border border-white/20 cursor-pointer transition-all ${ringStyle}`}
                  />
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-white text-black font-semibold text-xs uppercase tracking-wider hover:bg-neutral-200 cursor-pointer flex items-center justify-center gap-1.5 shadow-lg shadow-white/5 mt-2 transition-all"
          >
            <Plus className="w-3.5 h-3.5" />
            Pin Glass Note
          </button>
        </form>
      </div>

      {/* Notes Grid Area */}
      <div className="flex-1 min-h-[260px] max-h-[460px] overflow-y-auto pr-1 scrollbar-none">
        {notes.length === 0 ? (
          <div className="h-full flex flex-col justify-center items-center text-center p-8 border border-dashed border-white/5 bg-white/[0.01] rounded-2xl text-neutral-500">
            <Smile className="w-8 h-8 mb-2 opacity-50" />
            <p className="text-xs font-mono">No notes pinned yet.</p>
            <p className="text-[10px] font-mono mt-1">Be the first to leave a mark on Pravin's board!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {notes.map((note) => {
              const theme = colors[note.colorIndex % colors.length];
              return (
                <div
                  key={note.id}
                  className={`p-5 border backdrop-blur-md rounded-2xl shadow-lg relative flex flex-col justify-between group transition-all duration-300 hover:scale-[1.01] hover:shadow-xl ${theme.bg}`}
                >
                  {/* Decorative Pin */}
                  <div className="absolute top-2 right-2 flex items-center gap-1 opacity-45 group-hover:opacity-80 transition-opacity">
                    <Pin className="w-3 h-3 rotate-45 text-white" />
                  </div>

                  <div>
                    {/* Note text */}
                    <p className="text-xs italic leading-relaxed text-white font-sans pr-4 mb-4">
                      "{note.text}"
                    </p>
                  </div>

                  {/* Sender details */}
                  <div className="flex justify-between items-end border-t border-white/5 pt-2 mt-auto">
                    <div>
                      <h5 className="text-[11px] font-mono font-semibold text-white">
                        {note.senderName}
                      </h5>
                      <p className="text-[9px] font-mono text-neutral-400">
                        {note.company}
                      </p>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <span className="text-[8px] font-mono text-neutral-500">
                        {note.date}
                      </span>
                      
                      {/* Delete button (only visible on hover for realistic touch) */}
                      <button
                        onClick={() => handleDelete(note.id)}
                        className="opacity-0 group-hover:opacity-100 p-1 hover:bg-white/10 rounded text-red-400/80 hover:text-red-400 transition-all cursor-pointer"
                        title="Delete note"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

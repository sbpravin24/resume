import React, { useState, useRef, useEffect } from "react";
import { ChatMessage } from "../types";
import { Send, Bot, User, Sparkles, AlertCircle, FileText, Briefcase } from "lucide-react";

export default function ResumeChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content: "Hello there! I'm Pravin's Digital Twin, an AI Career Agent powered by Gemini 3.5. Ask me anything about Pravin's experience, skills, custom project details, or test how he fits your team!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Job Description Fit Check states
  const [showJdModal, setShowJdModal] = useState<boolean>(false);
  const [jdText, setJdText] = useState<string>("");

  // Cover Letter parameters
  const [showCoverLetterModal, setShowCoverLetterModal] = useState<boolean>(false);
  const [companyName, setCompanyName] = useState<string>("");
  const [roleTitle, setRoleTitle] = useState<string>("");

  const chatEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const sendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    setError(null);
    const userMessage: ChatMessage = {
      role: "user",
      content: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      // Map history correctly for the secure Express server-side Gemini 3.5 proxy
      const historyPayload = messages.map((m) => ({
        role: m.role === "user" ? "user" : "model",
        content: m.content
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: textToSend,
          history: historyPayload
        })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong while contacting Gemini 3.5.");
      }

      const assistantMessage: ChatMessage = {
        role: "assistant",
        content: data.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to communicate with AI Agent.");
      // Add a helpful fallback response
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "⚠️ [System Notice] I couldn't reach my server backend to call Gemini 3.5. Please double check that your API keys are configured correctly in the Secrets panel, or try again shortly!",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleJdSubmit = () => {
    if (!jdText.trim()) return;
    setShowJdModal(false);
    const prompt = `Here is a Job Description for a role I am hiring for:\n\n${jdText}\n\nPlease run an in-depth "Fit Assessment" evaluating how Sahil's background matches this role. Tell me his strongest highlights for this role and any specific experiences or projects that make him an exceptional hire!`;
    sendMessage(prompt);
    setJdText("");
  };

  const handleCoverLetterSubmit = () => {
    if (!companyName.trim() || !roleTitle.trim()) return;
    setShowCoverLetterModal(false);
    const prompt = `I would like you to draft a highly professional, compelling Cover Letter for Sahil Pavaskar applying to the company "${companyName}" for the role of "${roleTitle}". Incorporate details about his experience in full-stack engineering, Gemini AI workspace tooling, and Higgsfield video architectures!`;
    sendMessage(prompt);
    setCompanyName("");
    setRoleTitle("");
  };

  const quickPrompts = [
    { label: "Do you have React 19 experience?", prompt: "Could you tell me about Sahil's hands-on experience with React 19 and custom Tailwind styling? How does he optimize page speeds?" },
    { label: "Higgsfield visual projects", prompt: "Explain how Sahil designed the Higgsfield AI Video Synthesizer interface. What roles did visual temporal-consistency and WebGL canvas play?" },
    { label: "Tell me about education", prompt: "What is Sahil's educational background, and how did he master complex engineering topics, AI swarms, and graphic math?" }
  ];

  return (
    <div className="w-full flex flex-col h-[520px] bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl relative">
      {/* Glossy Reflection Highlight */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      {/* Chat Box Header */}
      <div className="flex items-center justify-between p-4 bg-white/5 border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <div className="relative">
            <div className="w-8 h-8 rounded-full bg-indigo-500/10 border border-indigo-400 flex items-center justify-center">
              <Bot className="w-4.5 h-4.5 text-indigo-400" />
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-green-500 rounded-full border border-[#02040a] animate-pulse" />
          </div>
          <div>
            <h3 className="text-xs font-mono font-semibold text-white tracking-wider uppercase flex items-center gap-1.5">
              Gemini 3.5 Agent
              <span className="text-[9px] bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-1.5 py-0.5 rounded font-mono">
                ONLINE
              </span>
            </h3>
            <p className="text-[10px] text-neutral-400 font-mono">Sahil's Digital Twin Assistant</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-amber-400 animate-spin [animation-duration:6s]" />
        </div>
      </div>

      {/* Chat Messages List */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4 scrollbar-none">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex items-start gap-2.5 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            {msg.role === "assistant" && (
              <div className="w-7 h-7 rounded-full bg-indigo-500/15 border border-indigo-500/25 flex items-center justify-center shrink-0 mt-0.5">
                <Bot className="w-3.5 h-3.5 text-indigo-400" />
              </div>
            )}
            
            <div className={`flex flex-col max-w-[85%] ${msg.role === "user" ? "items-end" : "items-start"}`}>
              <div
                className={`px-4 py-2.5 rounded-2xl text-xs font-sans leading-relaxed shadow-lg ${
                  msg.role === "user"
                    ? "bg-blue-600 text-white rounded-tr-none shadow-blue-500/10"
                    : "bg-white/5 border border-white/5 text-neutral-200 rounded-tl-none shadow-black/25"
                }`}
              >
                <div className="whitespace-pre-wrap font-sans">{msg.content}</div>
              </div>
              <span className="text-[9px] text-neutral-500 font-mono mt-1 px-1">{msg.timestamp}</span>
            </div>

            {msg.role === "user" && (
              <div className="w-7 h-7 rounded-full bg-blue-500/15 border border-blue-500/25 flex items-center justify-center shrink-0 mt-0.5">
                <User className="w-3.5 h-3.5 text-blue-400" />
              </div>
            )}
          </div>
        ))}

        {isLoading && (
          <div className="flex items-start gap-2.5 justify-start">
            <div className="w-7 h-7 rounded-full bg-indigo-500/15 border border-indigo-500/25 flex items-center justify-center shrink-0 mt-0.5">
              <Bot className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
            </div>
            <div className="bg-white/5 border border-white/5 px-4 py-3 rounded-2xl rounded-tl-none text-xs text-neutral-400 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-neutral-400 rounded-full animate-bounce [animation-delay:0ms]" />
              <span className="w-1.5 h-1.5 bg-neutral-400 rounded-full animate-bounce [animation-delay:150ms]" />
              <span className="w-1.5 h-1.5 bg-neutral-400 rounded-full animate-bounce [animation-delay:300ms]" />
              <span className="text-[10px] font-mono text-neutral-400 ml-1">Analyzing credentials...</span>
            </div>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Quick Actions Panel */}
      <div className="px-4 py-3 border-t border-white/5 bg-black/40 flex flex-wrap gap-2">
        {/* Fit Checker Button */}
        <button
          onClick={() => setShowJdModal(true)}
          className="px-3.5 py-1.5 rounded-lg bg-blue-500/10 border border-blue-400/30 text-blue-300 hover:bg-blue-500/25 hover:border-blue-400/50 text-[10px] font-mono flex items-center gap-1.5 cursor-pointer transition-all"
        >
          <Briefcase className="w-3 h-3" />
          JD Fit Evaluator
        </button>

        {/* Cover Letter Button */}
        <button
          onClick={() => setShowCoverLetterModal(true)}
          className="px-3.5 py-1.5 rounded-lg bg-indigo-500/10 border border-indigo-400/30 text-indigo-300 hover:bg-indigo-500/25 hover:border-indigo-400/50 text-[10px] font-mono flex items-center gap-1.5 cursor-pointer transition-all"
        >
          <FileText className="w-3 h-3" />
          Draft Cover Letter
        </button>

        {/* Quick Prompts */}
        {quickPrompts.map((qp, idx) => (
          <button
            key={idx}
            onClick={() => sendMessage(qp.prompt)}
            className="px-3.5 py-1.5 rounded-lg bg-white/5 border border-white/10 text-neutral-300 hover:bg-white/10 hover:text-white text-[10px] font-mono cursor-pointer transition-all"
          >
            {qp.label}
          </button>
        ))}
      </div>

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(input);
        }}
        className="p-3 bg-white/5 border-t border-white/10 flex gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about projects, skills, history..."
          className="flex-1 bg-black/40 border border-white/10 rounded-2xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-blue-400 font-sans"
        />
        <button
          type="submit"
          disabled={!input.trim() || isLoading}
          className="w-10 h-10 rounded-2xl bg-white text-black hover:bg-neutral-200 disabled:opacity-50 flex items-center justify-center shrink-0 cursor-pointer shadow-lg transition-all"
        >
          <Send className="w-4 h-4 text-black" />
        </button>
      </form>

      {/* MODAL 1: JD FIT EVALUATOR */}
      {showJdModal && (
        <div className="absolute inset-0 bg-[#02040a]/90 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="w-full max-w-sm bg-neutral-950/95 border border-white/15 rounded-3xl p-6 shadow-2xl relative">
            <h4 className="text-xs font-mono font-bold text-white tracking-widest uppercase mb-1 flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-blue-400" />
              JD FIT EVALUATOR
            </h4>
            <p className="text-[10px] text-neutral-400 font-mono mb-4">
              Paste the Job Description below. Gemini 3.5 will perform a custom matching evaluation of Sahil's resume.
            </p>
            <textarea
              rows={6}
              value={jdText}
              onChange={(e) => setJdText(e.target.value)}
              placeholder="Paste job title, key responsibilities, or technical specifications here..."
              className="w-full bg-black/40 border border-white/10 rounded-2xl p-3 text-xs text-white focus:outline-none focus:border-blue-400 font-sans mb-4 resize-none"
            />
            <div className="flex gap-2 justify-end">
              <button
                type="button"
                onClick={() => {
                  setShowJdModal(false);
                  setJdText("");
                }}
                className="px-4 py-2 rounded-xl border border-white/10 text-neutral-400 text-xs font-mono hover:bg-white/5 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleJdSubmit}
                disabled={!jdText.trim()}
                className="px-5 py-2 rounded-xl bg-white text-black font-semibold hover:bg-neutral-200 disabled:opacity-50 text-xs font-mono cursor-pointer"
              >
                Analyze Fit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: COVER LETTER DRAFTER */}
      {showCoverLetterModal && (
        <div className="absolute inset-0 bg-[#02040a]/90 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="w-full max-w-sm bg-neutral-950/95 border border-white/15 rounded-3xl p-6 shadow-2xl">
            <h4 className="text-xs font-mono font-bold text-white tracking-widest uppercase mb-1 flex items-center gap-2">
              <FileText className="w-4 h-4 text-indigo-400" />
              COVER LETTER BUILDER
            </h4>
            <p className="text-[10px] text-neutral-400 font-mono mb-4">
              Specify company parameters, and Gemini 3.5 will compose a beautifully structured application letter.
            </p>
            
            <div className="space-y-3 mb-4">
              <div>
                <label className="block text-[9px] text-neutral-400 font-mono uppercase mb-1">Company Name</label>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="e.g. Google, Stripe, Higgsfield"
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-400 font-sans"
                />
              </div>
              <div>
                <label className="block text-[9px] text-neutral-400 font-mono uppercase mb-1">Role Title</label>
                <input
                  type="text"
                  value={roleTitle}
                  onChange={(e) => setRoleTitle(e.target.value)}
                  placeholder="e.g. Senior Full-Stack AI Engineer"
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-400 font-sans"
                />
              </div>
            </div>

            <div className="flex gap-2 justify-end">
              <button
                type="button"
                onClick={() => {
                  setShowCoverLetterModal(false);
                  setCompanyName("");
                  setRoleTitle("");
                }}
                className="px-4 py-2 rounded-xl border border-white/10 text-neutral-400 text-xs font-mono hover:bg-white/5 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleCoverLetterSubmit}
                disabled={!companyName.trim() || !roleTitle.trim()}
                className="px-5 py-2 rounded-xl bg-white text-black font-semibold hover:bg-neutral-200 disabled:opacity-50 text-xs font-mono cursor-pointer"
              >
                Compose Letter
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

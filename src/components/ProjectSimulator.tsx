import React, { useEffect, useRef, useState } from "react";
import { Project } from "../types";
import { Play, RotateCcw, Shield, Terminal, Zap, Cpu, Sparkles } from "lucide-react";

interface ProjectSimulatorProps {
  project: Project;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  alpha: number;
}

export default function ProjectSimulator({ project }: ProjectSimulatorProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  
  // Orbit Simulator State
  const [gravity, setGravity] = useState<number>(0.15);
  const [friction, setFriction] = useState<number>(0.992);
  const [particleCount, setParticleCount] = useState<number>(150);
  const [orbitColor, setOrbitColor] = useState<string>("cyan");

  // Fluid Video Prompt State
  const [videoPrompt, setVideoPrompt] = useState<string>("liquid glowing chrome lava");
  const [fluidSpeed, setFluidSpeed] = useState<number>(1.5);
  const [fluidTheme, setFluidTheme] = useState<"chrome" | "glass" | "aurora">("chrome");

  // Agent Orchestrator State
  const [agentLogs, setAgentLogs] = useState<string[]>([]);
  const [activeNode, setActiveNode] = useState<string>("idle");
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [agentTask, setAgentTask] = useState<string>("Build a secure multi-user chat portal");

  const animationRef = useRef<number | null>(null);

  // -------------------------------------------------------------
  // SIMULATION 1: LIQUID ORBIT ENGINE (Gravity Mathematics)
  // -------------------------------------------------------------
  useEffect(() => {
    if (project.simulationType !== "orbit") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = canvas.parentElement?.clientWidth || 500);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 400);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener("resize", handleResize);

    // Gravity Attractor Node
    let attractorX = width / 2;
    let attractorY = height / 2;
    let isDragging = false;

    const particles: Particle[] = [];
    
    // Setup color palettes
    const getParticleColor = (theme: string) => {
      const colors = {
        cyan: ["rgba(6, 182, 212, 0.8)", "rgba(59, 130, 246, 0.8)", "rgba(14, 165, 233, 0.8)"],
        sunset: ["rgba(236, 72, 153, 0.8)", "rgba(239, 68, 68, 0.8)", "rgba(249, 115, 22, 0.8)"],
        aurora: ["rgba(16, 185, 129, 0.8)", "rgba(34, 197, 94, 0.8)", "rgba(59, 130, 246, 0.8)"],
      }[theme] || ["rgba(6, 182, 212, 0.8)", "rgba(59, 130, 246, 0.8)", "rgba(14, 165, 233, 0.8)"];
      return colors[Math.floor(Math.random() * colors.length)];
    };

    const initParticles = () => {
      particles.length = 0;
      for (let i = 0; i < particleCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const dist = 50 + Math.random() * 150;
        particles.push({
          x: attractorX + Math.cos(angle) * dist,
          y: attractorY + Math.sin(angle) * dist,
          // Give perpendicular velocity for orbital path
          vx: -Math.sin(angle) * (2 + Math.random() * 3),
          vy: Math.cos(angle) * (2 + Math.random() * 3),
          color: getParticleColor(orbitColor),
          size: 1.5 + Math.random() * 2.5,
          alpha: 0.5 + Math.random() * 0.5,
        });
      }
    };

    initParticles();

    // Mouse Listeners
    const onMouseDown = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const dx = mx - attractorX;
      const dy = my - attractorY;
      if (Math.sqrt(dx * dx + dy * dy) < 25) {
        isDragging = true;
      } else {
        // Spawn particles
        for (let i = 0; i < 5; i++) {
          particles.push({
            x: mx,
            y: my,
            vx: (Math.random() - 0.5) * 6,
            vy: (Math.random() - 0.5) * 6,
            color: getParticleColor(orbitColor),
            size: 1 + Math.random() * 3,
            alpha: 0.8,
          });
          if (particles.length > 300) particles.shift();
        }
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const rect = canvas.getBoundingClientRect();
      attractorX = e.clientX - rect.left;
      attractorY = e.clientY - rect.top;
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    canvas.addEventListener("mousedown", onMouseDown);
    canvas.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);

    const tick = () => {
      // Semi-transparent background for trails (Liquid reflection feel!)
      ctx.fillStyle = "rgba(2, 4, 10, 0.12)";
      ctx.fillRect(0, 0, width, height);

      // Draw Central Attractor (Glass node)
      ctx.save();
      ctx.shadowBlur = 15;
      ctx.shadowColor = orbitColor === "cyan" ? "#06b6d4" : orbitColor === "sunset" ? "#ec4899" : "#10b981";
      
      // Outer glassy glow
      ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
      ctx.strokeStyle = "rgba(255, 255, 255, 0.3)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(attractorX, attractorY, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Shiny inner reflection
      ctx.fillStyle = "rgba(255, 255, 255, 0.25)";
      ctx.beginPath();
      ctx.arc(attractorX - 4, attractorY - 4, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Update and Draw Particles
      particles.forEach((p) => {
        const dx = attractorX - p.x;
        const dy = attractorY - p.y;
        const distSq = dx * dx + dy * dy;
        const dist = Math.sqrt(distSq) || 1;

        // Gravitational acceleration
        const force = (gravity * 200) / (distSq + 100);
        p.vx += (dx / dist) * force;
        p.vy += (dy / dist) * force;

        // Apply friction
        p.vx *= friction;
        p.vy *= friction;

        // Update positions
        p.x += p.vx;
        p.y += p.vy;

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 4;
        ctx.shadowColor = p.color;
        ctx.fill();
      });

      animationRef.current = requestAnimationFrame(tick);
    };

    animationRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (canvas) {
        canvas.removeEventListener("mousedown", onMouseDown);
        canvas.removeEventListener("mousemove", onMouseMove);
      }
      window.removeEventListener("mouseup", onMouseUp);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [project, gravity, friction, particleCount, orbitColor]);

  // -------------------------------------------------------------
  // SIMULATION 2: HIGGSFIELD AI FLUID DYNAMICS (Swirling Waves)
  // -------------------------------------------------------------
  useEffect(() => {
    if (project.simulationType !== "video") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = canvas.parentElement?.clientWidth || 500);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 400);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener("resize", handleResize);

    const waves: { y: number; length: number; amplitude: number; speed: number; color: string; offset: number }[] = [];

    const getThemeColors = (theme: "chrome" | "glass" | "aurora") => {
      switch (theme) {
        case "chrome":
          return [
            "rgba(255, 255, 255, 0.15)",
            "rgba(148, 163, 184, 0.2)",
            "rgba(226, 232, 240, 0.1)",
            "rgba(15, 23, 42, 0.6)"
          ];
        case "glass":
          return [
            "rgba(165, 180, 252, 0.25)",
            "rgba(196, 181, 253, 0.2)",
            "rgba(253, 164, 186, 0.15)",
            "rgba(30, 27, 75, 0.6)"
          ];
        case "aurora":
          return [
            "rgba(52, 211, 153, 0.25)",
            "rgba(56, 189, 248, 0.2)",
            "rgba(139, 92, 246, 0.15)",
            "rgba(4, 47, 46, 0.6)"
          ];
      }
    };

    const setupWaves = () => {
      waves.length = 0;
      const palette = getThemeColors(fluidTheme);
      for (let i = 0; i < 4; i++) {
        waves.push({
          y: height / 2,
          length: 0.005 + i * 0.003,
          amplitude: 35 + i * 15,
          speed: (0.015 + i * 0.01) * fluidSpeed,
          color: palette[i % palette.length],
          offset: Math.random() * 100
        });
      }
    };

    setupWaves();

    let frame = 0;
    const tick = () => {
      ctx.fillStyle = "rgba(2, 4, 10, 0.2)";
      ctx.fillRect(0, 0, width, height);

      frame += 0.5;

      // Draw high-blur glassy background gradients
      ctx.save();
      const grad = ctx.createRadialGradient(width / 2, height / 2, 10, width / 2, height / 2, width / 1.5);
      if (fluidTheme === "chrome") {
        grad.addColorStop(0, "rgba(55, 65, 81, 0.15)");
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");
      } else if (fluidTheme === "glass") {
        grad.addColorStop(0, "rgba(99, 102, 241, 0.12)");
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");
      } else {
        grad.addColorStop(0, "rgba(16, 185, 129, 0.12)");
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");
      }
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
      ctx.restore();

      // Render physical wave ribbons
      waves.forEach((wave, idx) => {
        ctx.beginPath();
        ctx.moveTo(0, height);
        
        for (let x = 0; x < width; x++) {
          const y = wave.y + Math.sin(x * wave.length + wave.offset + frame * wave.speed) * wave.amplitude * Math.cos(x * 0.001);
          ctx.lineTo(x, y);
        }

        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fillStyle = wave.color;
        ctx.fill();

        // High gloss highlight edge line
        ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      // Overlay glossy reflection specs
      ctx.fillStyle = "rgba(255, 255, 255, 0.02)";
      ctx.fillRect(15, 15, width - 30, height - 30);

      animationRef.current = requestAnimationFrame(tick);
    };

    animationRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [project, fluidSpeed, fluidTheme]);

  // -------------------------------------------------------------
  // SIMULATION 3: MULTI-AGENT TERMINAL ORCHESTRATION
  // -------------------------------------------------------------
  const startAgentOrchestration = async () => {
    if (isRunning) return;
    setIsRunning(true);
    setAgentLogs([]);
    
    const logs = [
      "🤖 [Coordinator] Initiating task orchestrator...",
      "🔍 [Coordinator] Parsing prompt target: '" + agentTask + "'",
      "📌 [Coordinator] Spawning 3 specialist subagents: [Coder-1], [Security-Auditor], [Compiler-Bot]",
      "⚡ [Coder-1] Bootstrapping React component hierarchy...",
      "✍️ [Coder-1] Writing secure authentication forms & JWT validation wrappers...",
      "🛠️ [Compiler-Bot] Bundling server modules with esbuild (Target: CommonJS CJS)...",
      "🚨 [Compiler-Bot] BUILD ERROR: Module 'express-rate-limit' not declared.",
      "🧠 [Coordinator] self-debugging active. Dispatching installer API...",
      "📦 [Compiler-Bot] npm install express-rate-limit --save... SUCCESS",
      "🔄 [Compiler-Bot] Re-bundling modules... SUCCESS. dist/server.cjs generated.",
      "🛡️ [Security-Auditor] Reviewing Firestore security rules against blue-prints...",
      "✅ [Security-Auditor] Validation passed. Verified strictly authorized row-level reads.",
      "🚀 [Coordinator] Hot-deploying artifact to secure Cloud Run container...",
      "🎉 [Coordinator] TASK SUCCESSFUL. View active in iframe. Compile time: 2410ms!"
    ];

    const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

    const stages = ["coordinator", "coder", "compiler", "auditor", "deploy", "success"];

    for (let i = 0; i < logs.length; i++) {
      setAgentLogs((prev) => [...prev, logs[i]]);
      
      // Update visual nodes based on stage log
      if (i <= 2) setActiveNode("coordinator");
      else if (i <= 4) setActiveNode("coder");
      else if (i === 7) setActiveNode("coordinator"); // debugging
      else if (i <= 9) setActiveNode("compiler");
      else if (i <= 11) setActiveNode("auditor");
      else if (i === 12) setActiveNode("deploy");
      else setActiveNode("success");

      await sleep(1000 + Math.random() * 800);
    }
    
    setIsRunning(false);
  };

  return (
    <div className="w-full flex flex-col h-full select-none">
      {/* Simulation Box Header */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-white/10 bg-white/5 rounded-t-xl">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
          <span className="text-[11px] font-mono text-neutral-400 ml-2 tracking-wider uppercase">
            {project.name} (LIVE SIMULATOR)
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-[11px] font-mono text-neutral-400">
          <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
          <span>Interactive</span>
        </div>
      </div>

      {/* Simulator Content Area */}
      <div className="relative flex-1 bg-[#02040a] min-h-[300px] flex flex-col">
        {project.simulationType !== "agent" ? (
          // Canvas Renderers for ORBIT and FLUID WAVES
          <canvas
            ref={canvasRef}
            className="w-full h-full flex-1 cursor-crosshair rounded-b-xl"
          />
        ) : (
          // Visual Graph and Logs for AGENT SWARM
          <div className="flex-1 p-4 flex flex-col md:flex-row gap-4 h-full rounded-b-xl overflow-hidden">
            {/* Visual Node Graph */}
            <div className="flex-1 flex flex-col justify-center items-center gap-6 border border-white/5 bg-white/5 p-4 rounded-xl relative min-h-[160px]">
              {/* Pulsing connections */}
              <div className="absolute inset-0 flex items-center justify-center opacity-25">
                <div className="w-28 h-28 border border-dashed border-indigo-500 rounded-full animate-spin [animation-duration:15s]" />
                <div className="w-48 h-48 border border-dashed border-cyan-500 rounded-full absolute animate-spin [animation-duration:25s] [animation-direction:reverse]" />
              </div>

              {/* Coordinator Center Node */}
              <div
                className={`z-10 px-4 py-2 rounded-xl flex items-center gap-2 transition-all duration-300 ${
                  activeNode === "coordinator"
                    ? "bg-indigo-500/20 text-indigo-300 border-2 border-indigo-400 shadow-[0_0_15px_rgba(99,102,241,0.5)] scale-105"
                    : "bg-white/5 text-neutral-400 border border-white/10"
                }`}
              >
                <Cpu className="w-4 h-4" />
                <span className="text-xs font-semibold font-mono">Coordinator</span>
              </div>

              {/* Sub Nodes Row */}
              <div className="flex justify-between w-full max-w-sm gap-2 z-10">
                {/* Coder Node */}
                <div
                  className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all duration-300 ${
                    activeNode === "coder"
                      ? "bg-cyan-500/20 text-cyan-300 border-2 border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.5)] scale-105"
                      : "bg-white/5 text-neutral-400 border border-white/10"
                  }`}
                >
                  <Terminal className="w-3.5 h-3.5" />
                  <span className="text-[10px] font-mono">Coder-Bot</span>
                </div>

                {/* Compiler Node */}
                <div
                  className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all duration-300 ${
                    activeNode === "compiler"
                      ? "bg-amber-500/20 text-amber-300 border-2 border-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.5)] scale-105"
                      : "bg-white/5 text-neutral-400 border border-white/10"
                  }`}
                >
                  <Zap className="w-3.5 h-3.5" />
                  <span className="text-[10px] font-mono">Compiler</span>
                </div>

                {/* Security Auditor */}
                <div
                  className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all duration-300 ${
                    activeNode === "auditor"
                      ? "bg-emerald-500/20 text-emerald-300 border-2 border-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.5)] scale-105"
                      : "bg-white/5 text-neutral-400 border border-white/10"
                  }`}
                >
                  <Shield className="w-3.5 h-3.5" />
                  <span className="text-[10px] font-mono">Auditor</span>
                </div>
              </div>

              {/* Deploy Success Status */}
              <div
                className={`mt-4 px-4 py-1.5 rounded-full text-xs font-mono transition-all duration-300 ${
                  activeNode === "success"
                    ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500 animate-bounce"
                    : activeNode === "deploy"
                    ? "bg-indigo-500/20 text-indigo-400 border border-indigo-400 animate-pulse"
                    : "bg-white/5 text-neutral-500 border border-white/5"
                }`}
              >
                {activeNode === "success"
                  ? "✓ Deployment Complete"
                  : activeNode === "deploy"
                  ? "⚡ Provisioning Cloud Run..."
                  : "■ Idle (Awaiting Launch)"}
              </div>
            </div>

            {/* Terminal Log Output */}
            <div className="flex-1 flex flex-col bg-black/40 border border-white/5 rounded-xl p-3 h-[200px] md:h-auto overflow-hidden">
              <div className="flex items-center gap-2 mb-2 pb-2 border-b border-white/5">
                <Terminal className="w-3.5 h-3.5 text-neutral-400" />
                <span className="text-[10px] font-mono text-neutral-400">Agentic Orchestration Console</span>
              </div>
              <div className="flex-1 overflow-y-auto font-mono text-[10px] text-neutral-300 space-y-1.5 scrollbar-thin">
                {agentLogs.length === 0 ? (
                  <div className="text-neutral-500 italic h-full flex items-center justify-center">
                    Click 'Launch Orchestration Pipeline' to start simulated agent run
                  </div>
                ) : (
                  agentLogs.map((log, idx) => (
                    <div key={idx} className="leading-relaxed whitespace-pre-wrap animate-fade-in">
                      {log}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* Orbit Engine Bottom Controls Widget */}
        {project.simulationType === "orbit" && (
          <div className="absolute bottom-3 left-3 right-3 bg-[#02040a]/80 backdrop-blur-md border border-white/10 p-3 rounded-2xl flex flex-wrap gap-4 items-center justify-between text-xs z-10">
            <div className="flex items-center gap-4">
              <div className="flex flex-col gap-1">
                <span className="text-[10px] text-neutral-400 font-mono">Gravity (Force)</span>
                <input
                  type="range"
                  min="0.05"
                  max="0.4"
                  step="0.01"
                  value={gravity}
                  onChange={(e) => setGravity(parseFloat(e.target.value))}
                  className="w-24 accent-cyan-400 cursor-pointer h-1 bg-white/20 rounded-lg appearance-none"
                />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[10px] text-neutral-400 font-mono">Friction (Fluidity)</span>
                <input
                  type="range"
                  min="0.98"
                  max="0.999"
                  step="0.001"
                  value={friction}
                  onChange={(e) => setFriction(parseFloat(e.target.value))}
                  className="w-24 accent-cyan-400 cursor-pointer h-1 bg-white/20 rounded-lg appearance-none"
                />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[10px] text-neutral-400 font-mono">Particles</span>
                <input
                  type="range"
                  min="50"
                  max="300"
                  step="10"
                  value={particleCount}
                  onChange={(e) => setParticleCount(parseInt(e.target.value))}
                  className="w-24 accent-cyan-400 cursor-pointer h-1 bg-white/20 rounded-lg appearance-none"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setOrbitColor("cyan")}
                className={`w-4 h-4 rounded-full bg-cyan-400 border border-white/20 transition-transform ${orbitColor === "cyan" ? "scale-125 shadow-lg shadow-cyan-500/50" : ""}`}
              />
              <button
                onClick={() => setOrbitColor("sunset")}
                className={`w-4 h-4 rounded-full bg-pink-500 border border-white/20 transition-transform ${orbitColor === "sunset" ? "scale-125 shadow-lg shadow-pink-500/50" : ""}`}
              />
              <button
                onClick={() => setOrbitColor("aurora")}
                className={`w-4 h-4 rounded-full bg-emerald-500 border border-white/20 transition-transform ${orbitColor === "aurora" ? "scale-125 shadow-lg shadow-emerald-500/50" : ""}`}
              />
            </div>
          </div>
        )}

        {/* Video Dynamics Controls Widget */}
        {project.simulationType === "video" && (
          <div className="absolute bottom-3 left-3 right-3 bg-[#02040a]/80 backdrop-blur-md border border-white/10 p-3 rounded-2xl flex flex-col md:flex-row gap-3 items-center justify-between z-10">
            <div className="flex items-center gap-2 w-full md:w-auto">
              <span className="text-[10px] text-neutral-400 font-mono whitespace-nowrap">Prompt AI:</span>
              <input
                type="text"
                value={videoPrompt}
                onChange={(e) => setVideoPrompt(e.target.value)}
                placeholder="Type motion descriptors..."
                className="flex-1 md:w-48 bg-white/5 border border-white/10 rounded-md px-2 py-1 text-xs text-white focus:outline-none focus:border-indigo-400 font-mono"
              />
            </div>
            <div className="flex items-center gap-4 text-xs w-full md:w-auto justify-between">
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-neutral-400 font-mono">Speed:</span>
                <button
                  onClick={() => setFluidSpeed(0.5)}
                  className={`px-1.5 py-0.5 rounded text-[10px] font-mono ${fluidSpeed === 0.5 ? "bg-white/20 text-white" : "text-neutral-400"}`}
                >
                  0.5x
                </button>
                <button
                  onClick={() => setFluidSpeed(1.5)}
                  className={`px-1.5 py-0.5 rounded text-[10px] font-mono ${fluidSpeed === 1.5 ? "bg-white/20 text-white" : "text-neutral-400"}`}
                >
                  1x
                </button>
                <button
                  onClick={() => setFluidSpeed(3)}
                  className={`px-1.5 py-0.5 rounded text-[10px] font-mono ${fluidSpeed === 3 ? "bg-white/20 text-white" : "text-neutral-400"}`}
                >
                  2x
                </button>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => setFluidTheme("chrome")}
                  className={`px-2 py-1 rounded text-[10px] font-mono ${fluidTheme === "chrome" ? "bg-neutral-200 text-black" : "bg-white/5 text-neutral-400"}`}
                >
                  Chrome
                </button>
                <button
                  onClick={() => setFluidTheme("glass")}
                  className={`px-2 py-1 rounded text-[10px] font-mono ${fluidTheme === "glass" ? "bg-indigo-500 text-white" : "bg-white/5 text-neutral-400"}`}
                >
                  Glass
                </button>
                <button
                  onClick={() => setFluidTheme("aurora")}
                  className={`px-2 py-1 rounded text-[10px] font-mono ${fluidTheme === "aurora" ? "bg-emerald-500 text-white" : "bg-white/5 text-neutral-400"}`}
                >
                  Aurora
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Agent Orchestrator Control Panel */}
        {project.simulationType === "agent" && (
          <div className="border-t border-white/5 bg-white/5 p-3 rounded-b-3xl flex flex-col sm:flex-row gap-3 items-center justify-between">
            <div className="flex items-center gap-2 w-full sm:flex-1">
              <span className="text-[10px] text-neutral-400 font-mono whitespace-nowrap">Pipeline Prompt:</span>
              <input
                type="text"
                value={agentTask}
                onChange={(e) => setAgentTask(e.target.value)}
                placeholder="Enter prompt task..."
                disabled={isRunning}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-blue-400 font-mono disabled:opacity-50"
              />
            </div>
            <button
              onClick={startAgentOrchestration}
              disabled={isRunning}
              className="w-full sm:w-auto px-4 py-2 rounded-xl bg-white text-black font-semibold hover:bg-neutral-200 disabled:opacity-50 text-xs font-mono flex items-center justify-center gap-1.5 cursor-pointer shadow-lg transition-all"
            >
              <Play className="w-3.5 h-3.5" />
              Launch Pipeline
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

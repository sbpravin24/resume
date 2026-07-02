import React, { useState, useEffect } from "react";
import { PROJECTS, EXPERIENCES, SKILLS } from "./data";
import { Project, Experience } from "./types";
import ProjectSimulator from "./components/ProjectSimulator";
import ResumeChat from "./components/ResumeChat";
import GlassBoard from "./components/GlassBoard";
import { 
  Github, 
  Linkedin, 
  Mail, 
  FileText, 
  Sparkles, 
  Clock, 
  Compass, 
  Briefcase, 
  Award, 
  Terminal, 
  ChevronRight, 
  Video, 
  Cpu, 
  Orbit, 
  Sliders,
  ExternalLink
} from "lucide-react";

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project>(PROJECTS[0]);
  const [selectedExperience, setSelectedExperience] = useState<Experience | null>(EXPERIENCES[0]);
  const [currentTime, setCurrentTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString("en-US", { hour12: false }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#02040a] text-neutral-200 font-sans relative overflow-x-hidden pb-16">
      
      {/* SOLID LIQUID GLASS DYNAMIC BACKGROUND ORBS */}
      <style>{`
        @keyframes morph-one {
          0%, 100% { border-radius: 42% 58% 70% 30% / 45% 45% 55% 55%; transform: translate(0, 0) scale(1); }
          50% { border-radius: 70% 30% 52% 48% / 60% 40% 60% 40%; transform: translate(80px, 40px) scale(1.15); }
        }
        @keyframes morph-two {
          0%, 100% { border-radius: 50% 50% 30% 70% / 50% 60% 40% 50%; transform: translate(0, 0) scale(1); }
          50% { border-radius: 30% 70% 70% 30% / 50% 30% 70% 50%; transform: translate(-60px, -80px) scale(1.1); }
        }
        .liquid-orb-1 {
          animation: morph-one 20s infinite ease-in-out;
        }
        .liquid-orb-2 {
          animation: morph-two 16s infinite ease-in-out;
        }
      `}</style>

      {/* Decorative blurred color grids */}
      <div className="absolute top-[-100px] right-[-100px] w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none liquid-orb-2" />
      <div className="absolute bottom-[-100px] left-[-50px] w-[400px] h-[400px] bg-indigo-900/30 rounded-full blur-[100px] pointer-events-none liquid-orb-1" />
      <div className="absolute top-[40%] right-[-10%] w-[400px] h-[400px] bg-indigo-600/10 blur-[130px] pointer-events-none liquid-orb-2" />

      {/* HEADER SECTION */}
      <header className="sticky top-0 z-40 bg-[#02040a]/40 backdrop-blur-2xl border-b border-white/5 py-5 px-6 md:px-12 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-lg shadow-white/5">
            <div className="w-4 h-4 bg-[#02040a] rounded-sm rotate-45"></div>
          </div>
          <div>
            <h1 className="text-sm font-mono font-bold tracking-tighter uppercase text-white">PB. STUDIO</h1>
            <p className="text-[9px] font-mono tracking-widest text-white/40 uppercase">PRAVIN BASKARAN</p>
          </div>
        </div>

        {/* Minimalism custom menu links */}
        <div className="hidden md:flex gap-8 text-[11px] font-medium tracking-[0.2em] uppercase text-white/50">
          <a href="#solutions" className="hover:text-white transition-colors">Archive</a>
          <a href="#milestones" className="hover:text-white transition-colors">Experiment</a>
          <a href="#co-pilot" className="hover:text-white transition-colors">Vision</a>
          <a href="#sticky-board" className="hover:text-white transition-colors">Contact</a>
        </div>

        {/* Status indicator row */}
        <div className="hidden sm:flex items-center gap-6 text-[11px] font-mono text-neutral-400">
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-neutral-500" />
            <span>TIME: <span className="text-white">{currentTime || "16:00:00"}</span></span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)] animate-pulse" />
            <span className="text-xs text-white/70">ACTIVE</span>
          </div>
        </div>
      </header>

      {/* CORE HERO WRAPPER */}
      <main className="max-w-7xl mx-auto px-6 md:px-12 pt-8 space-y-12 relative z-10">
        
        {/* HERO SECTION WITH BENTO GRID PROFILE & SKILLS */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* PROFILE CARD - 7 Cols */}
          <div className="lg:col-span-7 bg-white/5 backdrop-blur-2xl border border-white/10 p-6 md:p-8 rounded-3xl shadow-2xl relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/15 to-transparent" />
            
            <div className="space-y-6">
              {/* Badge */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/80 text-[10px] font-mono uppercase tracking-widest">
                <Sparkles className="w-3 h-3 text-blue-400" />
                Available for elite contracts
              </div>

              {/* Pitch */}
              <div className="space-y-4">
                <h2 className="text-[64px] md:text-[110px] leading-[0.85] font-bold tracking-tighter mb-4 italic font-display text-white">
                  PRAVIN<br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">BASKARAN</span>
                </h2>
                <p className="text-lg text-white/60 font-sans font-light leading-relaxed max-w-xl">
                  Creative technologist specializing in the intersection of <span className="text-white">Generative AI</span> and <span className="text-white font-medium">Liquid Motion</span> design. Building with Gemini 3.5 and Higgsfield inside pristine interactive workspace modules.
                </p>
              </div>

              {/* Premium styled Buttons */}
              <div className="flex flex-wrap gap-4 pt-2">
                <a 
                  href="mailto:sbpravin1996@gmail.com"
                  className="px-6 py-3 rounded-full bg-white text-black font-semibold text-xs uppercase tracking-wider hover:bg-neutral-200 transition-all shadow-lg shadow-white/5 cursor-pointer"
                >
                  Download CV
                </a>
                <a 
                  href="#solutions"
                  className="px-6 py-3 rounded-full border border-white/20 backdrop-blur-md text-white font-semibold text-xs uppercase tracking-wider hover:bg-white/10 transition-all cursor-pointer"
                >
                  View Projects
                </a>
              </div>
            </div>

            {/* Visual Action Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-6 border-t border-white/5">
              <a 
                href="https://github.com/pravinbaskaran"
                target="_blank"
                rel="noreferrer"
                className="flex flex-col items-center justify-center p-3 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 hover:scale-[1.02] transition-all cursor-pointer text-center gap-1.5"
              >
                <Github className="w-5 h-5 text-neutral-300" />
                <span className="text-[10px] font-mono tracking-widest text-white">GITHUB</span>
              </a>

              <a 
                href="https://linkedin.com/in/pravin-baskaran"
                target="_blank"
                rel="noreferrer"
                className="flex flex-col items-center justify-center p-3 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 hover:scale-[1.02] transition-all cursor-pointer text-center gap-1.5"
              >
                <Linkedin className="w-5 h-5 text-blue-400" />
                <span className="text-[10px] font-mono tracking-widest text-white">LINKEDIN</span>
              </a>

              <a 
                href="mailto:sbpravin1996@gmail.com"
                className="flex flex-col items-center justify-center p-3 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 hover:scale-[1.02] transition-all cursor-pointer text-center gap-1.5"
              >
                <Mail className="w-5 h-5 text-indigo-300" />
                <span className="text-[10px] font-mono tracking-widest text-white">EMAIL</span>
              </a>

              <div className="flex flex-col items-center justify-center p-3 rounded-2xl bg-white/5 border border-white/10 text-center gap-1 shadow-md">
                <span className="text-xl font-display font-black leading-none text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">3+</span>
                <span className="text-[9px] font-mono tracking-wider text-neutral-400 uppercase">Years Exp</span>
              </div>
            </div>
          </div>

          {/* SKILLS GLASS MATRIX - 5 Cols */}
          <div className="lg:col-span-5 bg-white/5 backdrop-blur-2xl border border-white/10 p-6 md:p-8 rounded-3xl shadow-2xl relative flex flex-col justify-between">
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/15 to-transparent" />
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-mono font-bold text-white tracking-wider uppercase flex items-center gap-1.5">
                  <Sliders className="w-4 h-4 text-cyan-400" />
                  STRENGTH MATRIX
                </h3>
                <span className="text-[9px] font-mono text-neutral-400">SLIDERS</span>
              </div>

              {/* Skills Progress Trackers */}
              <div className="space-y-4 pt-2">
                {SKILLS.map((skill, idx) => (
                  <div key={idx} className="space-y-1 group">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-neutral-300 group-hover:text-white transition-colors">{skill.name}</span>
                      <span className="text-neutral-400 text-[10px]">{skill.level}%</span>
                    </div>
                    {/* Progress track */}
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/5 relative">
                      <div 
                        style={{ width: `${skill.level}%` }}
                        className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 shadow-[0_0_10px_rgba(255,255,255,0.2)]`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-[10px] font-mono text-neutral-500 leading-relaxed mt-6 text-center border-t border-white/5 pt-4">
              * Matrix calibrated daily using live Git repositories.
            </p>
          </div>
        </section>

        {/* PROJECTS SHOWCASE WITH LIVE COMPONENT SIMULATORS */}
        <section className="space-y-6">
          <div id="solutions" className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-white/5 pb-4 gap-2">
            <div className="space-y-1">
              <div className="text-[10px] uppercase tracking-[0.2em] text-blue-400 font-extrabold font-mono">SELECTED WORK</div>
              <h2 className="text-3xl font-display font-bold text-white tracking-tight italic">
                INTERACTIVE SOLUTIONS GALLERY
              </h2>
            </div>
            <p className="text-[11px] font-mono text-neutral-400">
              Select a solution card to launch live simulator engine
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            
            {/* Project Cards (Left side) - 5 Cols */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              {PROJECTS.map((proj) => {
                const isSelected = selectedProject.id === proj.id;
                return (
                  <button
                    key={proj.id}
                    onClick={() => setSelectedProject(proj)}
                    className={`w-full text-left p-5 rounded-3xl transition-all duration-300 border relative overflow-hidden cursor-pointer flex flex-col justify-between h-44 group ${
                      isSelected 
                        ? "bg-white/10 border-white/30 shadow-2xl scale-[1.01]" 
                        : "bg-white/5 border-white/10 hover:bg-white/8 hover:border-white/20"
                    }`}
                  >
                    {/* Shiny indicator for selection */}
                    {isSelected && (
                      <div className="absolute top-0 left-0 bottom-0 w-1 bg-gradient-to-b from-blue-400 to-indigo-300" />
                    )}

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[9px] font-mono text-neutral-400 uppercase tracking-wider">
                          {proj.role}
                        </span>
                        
                        {proj.simulationType === "video" && <Video className="w-4 h-4 text-pink-400" />}
                        {proj.simulationType === "agent" && <Cpu className="w-4 h-4 text-indigo-400" />}
                        {proj.simulationType === "orbit" && <Orbit className="w-4 h-4 text-cyan-400" />}
                      </div>

                      <h3 className="text-sm font-semibold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-neutral-400 font-sans">
                        {proj.name}
                      </h3>
                      
                      <p className="text-xs text-neutral-400 font-sans line-clamp-2">
                        {proj.description}
                      </p>
                    </div>

                    {/* Tech list */}
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {proj.tech.slice(0, 3).map((t, idx) => (
                        <span key={idx} className="px-2.5 py-0.5 rounded-lg bg-white/5 border border-white/10 text-[9px] font-mono text-neutral-300">
                          {t}
                        </span>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Interactive simulator panel (Right side) - 7 Cols */}
            <div className="lg:col-span-7 flex flex-col bg-white/5 border border-white/10 rounded-3xl overflow-hidden shadow-2xl relative min-h-[440px] h-full justify-between">
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/15 to-transparent" />
              
              {/* Load appropriate simulation */}
              <div className="flex-1 flex flex-col h-full">
                <ProjectSimulator project={selectedProject} />
              </div>

              {/* Simulator Description box */}
              <div className="p-5 border-t border-white/5 bg-black/60">
                <h4 className="text-[10px] font-mono font-bold text-blue-400 tracking-widest uppercase mb-1 flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-blue-400" />
                  Engineering Details
                </h4>
                <p className="text-xs text-neutral-400 font-sans leading-relaxed">
                  {selectedProject.longDescription}
                </p>
                
                <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-white/5">
                  <span className="text-[10px] font-mono text-neutral-400 font-semibold mr-1">STACK:</span>
                  {selectedProject.tech.map((t, idx) => (
                    <span key={idx} className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-[10px] font-mono text-white">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* WORK HISTORY / EXPERIENCES */}
        <section className="space-y-6">
          <div id="milestones" className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-white/5 pb-4 gap-2">
            <div className="space-y-1">
              <div className="text-[10px] uppercase tracking-[0.2em] text-indigo-400 font-extrabold font-mono">TIMELINE</div>
              <h2 className="text-3xl font-display font-bold text-white tracking-tight italic">
                CAREER MILESTONES
              </h2>
            </div>
            <p className="text-[11px] font-mono text-neutral-400">
              Interactive workspace chronology
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            
            {/* Timeline Left Rail - Roles list */}
            <div className="md:col-span-4 flex flex-col gap-3 relative">
              <div className="absolute left-4 top-4 bottom-4 w-[1px] bg-white/10 hidden md:block" />
              
              {EXPERIENCES.map((exp) => {
                const isSelected = selectedExperience?.id === exp.id;
                return (
                  <button
                    key={exp.id}
                    onClick={() => setSelectedExperience(exp)}
                    className={`w-full text-left p-4 pl-5 md:pl-8 rounded-2xl border transition-all cursor-pointer relative ${
                      isSelected
                        ? "bg-white/10 border-white/20 shadow-md scale-[1.01]"
                        : "bg-transparent border-transparent hover:bg-white/5 hover:border-white/10"
                    }`}
                  >
                    {/* Visual Dot on Timeline rail */}
                    <div className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full border hidden md:block transition-all ${
                      isSelected ? "bg-blue-400 border-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.8)] scale-125" : "bg-neutral-800 border-neutral-600"
                    }`} />

                    <h4 className="text-xs font-mono font-semibold text-white leading-tight">
                      {exp.role}
                    </h4>
                    <p className="text-[11px] font-mono text-neutral-400 mt-1">
                      {exp.company}
                    </p>
                    <span className="text-[10px] font-mono text-neutral-500 mt-0.5 block">
                      {exp.period}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Timeline Right Rail - Experience Details Sheet */}
            <div className="md:col-span-8 bg-white/5 backdrop-blur-2xl border border-white/10 p-6 md:p-8 rounded-3xl shadow-2xl relative min-h-[220px]">
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
              
              {selectedExperience ? (
                <div className="space-y-4 animate-fade-in">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-4">
                    <div>
                      <h3 className="text-base font-semibold text-white font-sans">
                        {selectedExperience.role}
                      </h3>
                      <p className="text-xs font-mono text-indigo-300 mt-0.5">
                        {selectedExperience.company}
                      </p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono text-neutral-300 w-fit">
                      {selectedExperience.period}
                    </span>
                  </div>

                  <p className="text-xs text-neutral-300 font-sans leading-relaxed">
                    {selectedExperience.description}
                  </p>

                  <div className="space-y-2 pt-2">
                    <h5 className="text-[11px] font-mono font-bold text-white uppercase tracking-wider flex items-center gap-1">
                      <Award className="w-3.5 h-3.5 text-amber-400" />
                      Key Accomplishments
                    </h5>
                    <ul className="space-y-1.5 pl-1">
                      {selectedExperience.achievements.map((ach, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-neutral-400 font-sans leading-relaxed">
                          <ChevronRight className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                          <span>{ach}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <div className="h-full flex items-center justify-center text-neutral-500 italic text-xs font-mono">
                  Select a milestone on the left rail to view achievements
                </div>
              )}
            </div>

          </div>
        </section>

        {/* CAREER AI CHAT AGENT */}
        <section className="space-y-6 pt-4">
          <div id="co-pilot" className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-white/5 pb-4 gap-2">
            <div className="space-y-1">
              <div className="text-[10px] uppercase tracking-[0.2em] text-blue-400 font-extrabold font-mono">CO-PILOT</div>
              <h2 className="text-3xl font-display font-bold text-white tracking-tight italic">
                INTERACTIVE CO-PILOT ASSISTANT
              </h2>
            </div>
            <p className="text-[11px] font-mono text-neutral-400">
              Powered by Gemini 3.5 & Secure Express Proxy
            </p>
          </div>

          <ResumeChat />
        </section>

        {/* GLASS MESSAGE BOARD */}
        <section className="space-y-6 pt-4">
          <div id="sticky-board" className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-white/5 pb-4 gap-2">
            <div className="space-y-1">
              <div className="text-[10px] uppercase tracking-[0.2em] text-pink-400 font-extrabold font-mono">GUESTBOOK</div>
              <h2 className="text-3xl font-display font-bold text-white tracking-tight italic">
                VISITOR STICKY GLASS BOARD
              </h2>
            </div>
            <p className="text-[11px] font-mono text-neutral-400">
              Leave transient or persistent feedback on-chain
            </p>
          </div>

          <GlassBoard />
        </section>

      </main>

      {/* FOOTER */}
      <footer className="max-w-7xl mx-auto px-6 md:px-12 mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-end gap-6 text-xs font-mono text-neutral-500 relative z-10 pb-12">
        <div className="flex gap-12 text-left">
          <div>
            <div className="text-[10px] uppercase tracking-widest text-white/30 mb-1">LOCATION</div>
            <div className="text-neutral-300 text-xs font-sans">Mumbai, IN — Remote</div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-widest text-white/30 mb-1">AVAILABILITY</div>
            <div className="text-neutral-300 text-xs flex items-center gap-2 font-sans">
              <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
              Open for collaboration
            </div>
          </div>
        </div>
        <div className="text-[10px] font-mono text-white/20 text-right uppercase">
          ENGINE: GEMINI_3.5_TURBO // ASSETS: HIGGSFIELD.V2
        </div>
      </footer>

    </div>
  );
}

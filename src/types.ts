export interface Project {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  tech: string[];
  role: string;
  duration: string;
  achievements: string[];
  simulationType: "orbit" | "video" | "agent" | "canvas";
  imageUrl?: string;
  videoUrl?: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  achievements: string[];
}

export interface Skill {
  name: string;
  category: "Frontend" | "Backend" | "AI & ML" | "DevOps & Cloud";
  level: number; // 0 to 100
  color: string; // Tailwind glow class
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export interface MessageBoardNote {
  id: string;
  senderName: string;
  company: string;
  text: string;
  date: string;
  colorIndex: number;
}

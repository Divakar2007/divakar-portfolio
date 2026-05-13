export interface Skill {
  name: string;
  level: number;
  icon: string;
}

export interface SkillCategory {
  title: string;
  icon: string;
  color: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming",
    icon: "Code2",
    color: "#0ea5e9",
    skills: [
      { name: "Python", level: 90, icon: "🐍" },
      { name: "C++", level: 75, icon: "⚙️" },
      { name: "JavaScript", level: 70, icon: "✨" },
      { name: "HTML / CSS", level: 80, icon: "🎨" },
    ],
  },
  {
    title: "AI & Machine Learning",
    icon: "Brain",
    color: "#8b5cf6",
    skills: [
      { name: "TensorFlow", level: 80, icon: "🤖" },
      { name: "OpenCV", level: 85, icon: "👁️" },
      { name: "Computer Vision", level: 80, icon: "📷" },
      { name: "Deep Learning", level: 75, icon: "🧠" },
      { name: "Machine Learning", level: 78, icon: "📊" },
    ],
  },
  {
    title: "Embedded & Hardware",
    icon: "Cpu",
    color: "#06b6d4",
    skills: [
      { name: "Raspberry Pi", level: 85, icon: "🫐" },
      { name: "Arduino", level: 80, icon: "🔌" },
      { name: "PIC16F877A", level: 70, icon: "🔧" },
      { name: "IoT Systems", level: 78, icon: "🌐" },
      { name: "Sensors & Relays", level: 82, icon: "⚡" },
    ],
  },
  {
    title: "Tools & Platforms",
    icon: "Wrench",
    color: "#10b981",
    skills: [
      { name: "Blender", level: 75, icon: "🎭" },
      { name: "Unreal Engine", level: 65, icon: "🎮" },
      { name: "Linux", level: 72, icon: "🐧" },
      { name: "GitHub", level: 85, icon: "🐙" },
      { name: "Azure", level: 60, icon: "☁️" },
    ],
  },
];

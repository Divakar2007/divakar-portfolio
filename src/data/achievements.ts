export interface Achievement {
  id: number;
  title: string;
  description: string;
  icon: string;
  color: string;
  metric?: string;
}

export const achievements: Achievement[] = [
  {
    id: 1,
    title: "AI + Embedded Integration",
    description: "Built complete AI-powered embedded systems integrating edge inference with hardware control mechanisms.",
    icon: "🤖",
    color: "#0ea5e9",
    metric: "Edge AI",
  },
  {
    id: 2,
    title: "Real-Time Computer Vision",
    description: "Developed real-time computer vision systems for object detection and automated safety monitoring.",
    icon: "👁️",
    color: "#8b5cf6",
    metric: "Real-Time",
  },
  {
    id: 3,
    title: "Robotics & Rover Development",
    description: "Contributed to intelligent rover systems for the MARS Rover Team, combining robotics with embedded technologies.",
    icon: "🚀",
    color: "#06b6d4",
    metric: "Rover Dev",
  },
  {
    id: 4,
    title: "Immersive VR Experiences",
    description: "Created educational 360° VR content and realistic 3D environments using Blender and Unreal Engine.",
    icon: "🎭",
    color: "#10b981",
    metric: "VR Tech",
  },
  {
    id: 5,
    title: "IoT Automation Solutions",
    description: "Designed and deployed IoT automation systems with sensor integration, relay control, and real-time monitoring.",
    icon: "⚡",
    color: "#f59e0b",
    metric: "IoT Systems",
  },
  {
    id: 6,
    title: "Edge AI Deployments",
    description: "Successfully deployed optimized AI models on resource-constrained edge hardware including Raspberry Pi.",
    icon: "🧠",
    color: "#ec4899",
    metric: "Edge Deploy",
  },
  {
    id: 7,
    title: "Full-Stack Technical Projects",
    description: "Built multiple full-stack technical projects spanning web platforms, AI systems, and hardware solutions.",
    icon: "🏗️",
    color: "#6366f1",
    metric: "7+ Projects",
  },
];

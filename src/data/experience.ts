export interface ExperienceItem {
  id: number;
  role: string;
  organization: string;
  period: string;
  description: string;
  points: string[];
  icon: string;
  color: string;
}

export const experiences: ExperienceItem[] = [
  {
    id: 1,
    role: "MARS Rover Team Member",
    organization: "Robotics Division",
    period: "2023 – Present",
    description: "Active contributor to robotics and intelligent rover systems, working on real-world engineering challenges.",
    points: [
      "Developed embedded systems for rover control and automation",
      "Collaborated on hardware-software integration for autonomous navigation",
      "Worked on sensor fusion and real-time data processing",
      "Contributed to team design reviews and engineering documentation",
    ],
    icon: "🤖",
    color: "#0ea5e9",
  },
  {
    id: 2,
    role: "AI & Embedded Systems Developer",
    organization: "Independent Projects",
    period: "2022 – Present",
    description: "Built multiple AI-powered embedded systems integrating computer vision, edge AI, and hardware automation.",
    points: [
      "Deployed TensorFlow Lite models on Raspberry Pi for edge inference",
      "Integrated OpenCV for real-time computer vision applications",
      "Designed relay-based hardware automation circuits",
      "Developed IoT systems with sensor data pipelines",
    ],
    icon: "⚙️",
    color: "#8b5cf6",
  },
  {
    id: 3,
    role: "Computer Vision Researcher",
    organization: "Self-Directed Research",
    period: "2022 – Present",
    description: "Researched and implemented computer vision solutions for object detection, image classification, and real-time video processing.",
    points: [
      "Explored deep learning architectures for object detection",
      "Experimented with YOLO and SSD for real-time applications",
      "Applied transfer learning for custom dataset training",
      "Documented findings and shared knowledge within academic community",
    ],
    icon: "👁️",
    color: "#06b6d4",
  },
  {
    id: 4,
    role: "3D & VR Content Creator",
    organization: "Educational Technology",
    period: "2023",
    description: "Created immersive educational VR content and realistic 3D environments for interactive learning experiences.",
    points: [
      "Produced 360° educational VR video content",
      "Designed high-fidelity 3D environments in Blender",
      "Developed interactive learning modules using Unreal Engine",
      "Optimized rendering pipelines for VR delivery",
    ],
    icon: "🎭",
    color: "#10b981",
  },
];

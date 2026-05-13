export interface Project {
  id: number;
  title: string;
  shortDesc: string;
  description: string;
  features: string[];
  technologies: string[];
  category: string;
  github?: string;
  demo?: string;
  image?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "AI Helmet Detection System",
    shortDesc: "Real-time edge AI safety system with relay-based ignition control",
    description:
      "Built a Raspberry Pi-based helmet detection system using TensorFlow Lite and OpenCV for real-time rider safety monitoring. The system controls ignition using relays and continuously monitors helmet usage during travel, creating a hardware-software integrated safety solution.",
    features: [
      "Real-time helmet detection at the edge",
      "Raspberry Pi deployment with TFLite",
      "Relay-based ignition automation",
      "Safety buzzer alert system",
      "Low-latency edge AI inference",
      "Continuous monitoring loop",
    ],
    technologies: ["TensorFlow Lite", "OpenCV", "Raspberry Pi", "Python", "Relay Module", "Edge AI"],
    category: "AI & Embedded",
    featured: true,
  },
  {
    id: 2,
    title: "AADINA – AI Ecosystem",
    shortDesc: "Advanced all-in-one AI platform with multi-modal intelligence",
    description:
      "Developing an advanced AI ecosystem named AADINA (Artificial And Developing Intelligence Networking Assistant) — an all-in-one intelligent platform integrating text generation, image generation, voice synthesis, video generation, AI automation, predictive systems, and personalization.",
    features: [
      "Multi-modal text and image generation",
      "Voice synthesis and audio AI",
      "AI-powered automation pipeline",
      "Predictive intelligence systems",
      "Personalized AI adaptation",
      "Unified AI platform architecture",
    ],
    technologies: ["Python", "Deep Learning", "NLP", "Computer Vision", "TensorFlow", "AI Automation"],
    category: "AI & ML",
    featured: true,
  },
  {
    id: 3,
    title: "MARS Rover Team",
    shortDesc: "Robotics and intelligent rover system for real-world engineering",
    description:
      "Worked on robotics and intelligent rover systems focused on automation, embedded systems, and real-world engineering applications. Contributed to rover hardware-software integration, navigation systems, and autonomous control mechanisms.",
    features: [
      "Autonomous rover navigation",
      "Embedded systems integration",
      "Real-world robotics engineering",
      "Hardware-software co-design",
      "Team collaboration on complex systems",
    ],
    technologies: ["Embedded Systems", "Robotics", "Automation", "C++", "Sensors", "Control Systems"],
    category: "Robotics",
    featured: true,
  },
  {
    id: 4,
    title: "360° VR Educational Content",
    shortDesc: "Immersive VR learning experiences with realistic 3D environments",
    description:
      "Created immersive 360° educational VR videos and realistic 3D learning environments using Blender and Unreal Engine. Designed interactive educational content that provides students with engaging and immersive learning experiences.",
    features: [
      "360° panoramic video creation",
      "Realistic 3D environment modeling",
      "Interactive VR learning modules",
      "High-fidelity rendering pipeline",
      "Educational content design",
    ],
    technologies: ["Blender", "Unreal Engine", "3D Modeling", "VR", "360° Video"],
    category: "VR & 3D",
  },
  {
    id: 5,
    title: "Drone Development Project",
    shortDesc: "Custom drone design and hardware integration for aerial systems",
    description:
      "Worked on drone development including custom frame design, flight controller integration, and hardware components. Explored autonomous flight capabilities and payload management for various application scenarios.",
    features: [
      "Custom drone frame design",
      "Flight controller integration",
      "Hardware component selection",
      "Flight stability optimization",
      "Autonomous flight exploration",
    ],
    technologies: ["Drone Engineering", "Flight Controller", "Electronics", "Hardware Integration", "IoT"],
    category: "Hardware",
  },
  {
    id: 6,
    title: "Restaurant Pre-Booking Web App",
    shortDesc: "Food pre-ordering platform to eliminate restaurant wait times",
    description:
      "Developed a food pre-booking platform that allows customers to browse menus and order meals before arriving at the restaurant. Designed to significantly reduce waiting time and improve the dining experience through smart ordering.",
    features: [
      "Pre-order food before arrival",
      "Digital menu browsing",
      "Booking and reservation system",
      "Real-time order status tracking",
      "Responsive web design",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "Web Development", "UX Design"],
    category: "Web Dev",
  },
  {
    id: 7,
    title: "Onebasket E-commerce Platform",
    shortDesc: "Full-featured e-commerce platform for home essentials and lifestyle",
    description:
      "Created a comprehensive e-commerce platform focused on home essentials, décor items, and lifestyle products. Built with a clean shopping experience, product catalog management, and intuitive checkout flow.",
    features: [
      "Product catalog management",
      "Shopping cart and checkout",
      "Home essentials & decor niche",
      "Responsive shopping experience",
      "Clean product display UI",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "E-commerce", "Web Design"],
    category: "Web Dev",
  },
];

export const projectCategories = ["All", "AI & Embedded", "AI & ML", "Robotics", "VR & 3D", "Hardware", "Web Dev"];

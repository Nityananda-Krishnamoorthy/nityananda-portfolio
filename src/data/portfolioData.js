export const PERSONAL_INFO = {
  name: "Nityananda K",
  fullName: "Nityananda Krishnamoorthy",
  title: "Full-Stack Developer & Software Engineer",
  tagline: "Crafting High-Performance Web Applications & AI-Driven Experiences",
  bio: "Full-stack developer passionate about building scalable, secure, and intuitive web solutions. Experienced in the MERN stack, Python, API architecture, and modern front-end frameworks, with a deep interest in machine learning, GenAI integration, and data-driven systems.",
  location: "India",
  email: "contactmenitish06@gmail.com",
  cvUrl: "https://drive.google.com/drive/folders/1T-IlnKMj3pNvjbv8ArV8Mvi4Ih__XnU3?usp=sharing",
  availableForWork: true,
  statusText: "Available for full-time roles & exciting projects",
  socials: {
    github: "https://github.com/Nityananda-Krishnamoorthy",
    linkedin: "https://www.linkedin.com/in/nityananda-krishnanmoorthy",
    twitter: "https://x.com/NityanandaK6",
    email: "mailto:contactmenitish06@gmail.com",
  },
  stats: [
    { label: "Years Coding", value: "4+" },
    { label: "Projects Completed", value: "15+" },
    { label: "GitHub Repositories", value: "34+" },
    { label: "Dedication to Quality", value: "100%" },
  ]
};

export const PROJECTS_DATA = [
  {
    id: "nexis",
    title: "NEXIS - Social Media Platform",
    category: "Full Stack",
    badge: "Featured Full Stack",
    description: "A production-grade social network featuring secure JWT authentication, rich media uploads via Cloudinary, algorithmic user feeds, bookmarking, hashtag search, and privacy controls.",
    highlights: [
      "Custom JWT auth with refresh tokens & secure HTTP-only cookies",
      "Media processing & instant image optimization via Cloudinary",
      "Engaging real-time interactions with feed aggregation"
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Cloudinary", "Tailwind CSS"],
    github: "https://github.com/Nityananda-Krishnamoorthy/client.git",
    live: "https://client-beige-ten-94.vercel.app/",
    featured: true,
  },
  {
    id: "apple-iphone",
    title: "Apple iPhone 15 Pro Showcase",
    category: "Frontend & 3D",
    badge: "Interactive 3D / GSAP",
    description: "An Apple-inspired product landing page featuring high-fidelity GSAP scroll-triggered animations, interactive video carousels, 3D element rendering, and real-time performance telemetry with Sentry.",
    highlights: [
      "Smooth timeline-based GSAP & ScrollTrigger animations",
      "High-precision 3D model interaction & dynamic video scrubbers",
      "Integrated Sentry telemetry for error & frame rate tracking"
    ],
    tech: ["React", "GSAP", "Tailwind CSS", "Framer Motion", "Sentry", "Vite"],
    github: "https://github.com/Nityananda-Krishnamoorthy/Apple-iPhone.git",
    live: "https://apple-iphone-clone-website.vercel.app/",
    featured: true,
  },
  {
    id: "gemini-clone",
    title: "Gemini AI Assistant Clone",
    category: "AI & GenAI",
    badge: "GenAI Powered",
    description: "An AI chat platform simulating Google Gemini Pro. Features streaming responses, chat history management, markdown rendering with syntax-highlighted code blocks, and prompt suggestions.",
    highlights: [
      "Direct integration with Google Gemini Pro API",
      "Streamed markdown responses & real-time syntax highlighting",
      "Clean UI mimicking Google's latest Gemini design language"
    ],
    tech: ["React", "Gemini API", "Tailwind CSS", "JavaScript", "Context API"],
    github: "https://github.com/Nityananda-Krishnamoorthy/Gemini-Clone.git",
    live: "https://gemini-clone-nityananda.vercel.app/",
    featured: true,
  },
  {
    id: "admin-dashboard",
    title: "Enterprise Admin & Analytics Hub",
    category: "Full Stack",
    badge: "Analytics Dashboard",
    description: "Comprehensive administrative dashboard featuring dynamic data charts, inventory management, user permission controls, financial summaries, and real-time dark/light mode.",
    highlights: [
      "Modular Redux state management for large dataset manipulation",
      "Interactive data visualizations with Recharts & Material UI",
      "Fully responsive layout designed for desktop and tablets"
    ],
    tech: ["React", "Material UI", "Redux Toolkit", "JavaScript", "Recharts"],
    github: "https://github.com/Nityananda-Krishnamoorthy/Admin-Dashboard.git",
    live: "https://admin-dashboard-seven-zeta-30.vercel.app/dashboard",
    featured: false,
  },
  {
    id: "eduvision-xr",
    title: "EduVision-XR Immersive Learning",
    category: "Frontend & 3D",
    badge: "Augmented Reality",
    description: "Interactive educational web platform incorporating Augmented Reality (AR) models to make complex STEM concepts intuitive and hands-on for students.",
    highlights: [
      "WebXR / 3D model integration for browser-based augmented reality",
      "Strong TypeScript typing and optimized render pipelines",
      "Engaging curriculum-aligned interactive simulations"
    ],
    tech: ["React", "TypeScript", "Tailwind CSS", "WebXR", "Three.js"],
    github: "https://github.com/Nityananda-Krishnamoorthy/EduVision-XR.git",
    live: "https://sher-ar-edu-system.vercel.app",
    featured: false,
  },
  {
    id: "sorting-visualizer",
    title: "Algorithm Sorting Visualizer",
    category: "Tools & Apps",
    badge: "Algorithm Visualizer",
    description: "Interactive web visualization of fundamental sorting algorithms (QuickSort, MergeSort, BubbleSort, HeapSort). Features real-time speed regulation, comparison counter, and responsive bar animations.",
    highlights: [
      "Step-by-step visual feedback with color-coded comparison states",
      "Dynamic speed and array size adjustments",
      "Optimized DOM animations without frame drops"
    ],
    tech: ["JavaScript", "HTML5", "SCSS", "CSS Animations"],
    github: "https://github.com/Nityananda-Krishnamoorthy/SortingVisualizer.git",
    live: "https://sorting-visualizer-nityananda.vercel.app/",
    featured: false,
  },
  {
    id: "task-manager",
    title: "TaskFlow - MERN Task Management",
    category: "Full Stack",
    badge: "Productivity",
    description: "Full-stack productivity suite featuring task status boards, priority tagging, deadline notifications, and clean RESTful API integration.",
    highlights: [
      "Robust CRUD API built with Express.js and MongoDB",
      "Instant state updates and optimistic UI rendering",
      "Filter tasks by status, priority, and date"
    ],
    tech: ["React", "MongoDB", "Node.js", "Express.js", "Tailwind CSS"],
    github: "https://github.com/Nityananda-Krishnamoorthy/MERN-ToDo-App.git",
    live: "https://mern-todo-app-vpi6.onrender.com/",
    featured: false,
  }
];

export const SKILLS_DATA = [
  {
    category: "Frontend & UI",
    skills: [
      { name: "React 19", level: "Expert" },
      { name: "TypeScript", level: "Advanced" },
      { name: "JavaScript (ES6+)", level: "Expert" },
      { name: "Tailwind CSS", level: "Expert" },
      { name: "Framer Motion", level: "Advanced" },
      { name: "GSAP", level: "Intermediate" },
      { name: "HTML5 & CSS3", level: "Expert" },
      { name: "Redux / Zustand", level: "Advanced" },
    ]
  },
  {
    category: "Backend & Systems",
    skills: [
      { name: "Node.js", level: "Advanced" },
      { name: "Express.js", level: "Advanced" },
      { name: "Python", level: "Advanced" },
      { name: "Django", level: "Intermediate" },
      { name: "RESTful APIs", level: "Expert" },
      { name: "JWT & Auth", level: "Advanced" },
      { name: "WebSockets", level: "Intermediate" },
      { name: "Java", level: "Intermediate" },
    ]
  },
  {
    category: "Databases & DevOps",
    skills: [
      { name: "MongoDB", level: "Advanced" },
      { name: "MySQL", level: "Advanced" },
      { name: "Git & GitHub", level: "Expert" },
      { name: "Docker", level: "Intermediate" },
      { name: "Vercel & Render", level: "Advanced" },
      { name: "Postman", level: "Expert" },
    ]
  },
  {
    category: "AI, Data & Tools",
    skills: [
      { name: "Gemini API", level: "Advanced" },
      { name: "OpenAI / LLMs", level: "Intermediate" },
      { name: "Data Structures & Algorithms", level: "Advanced" },
      { name: "SQL & Analytics", level: "Advanced" },
      { name: "Figma", level: "Intermediate" },
      { name: "Three.js / WebGL", level: "Intermediate" },
    ]
  }
];

export const TIMELINE_DATA = [
  {
    period: "2024 - Present",
    role: "Full-Stack & AI Systems Developer",
    organization: "Independent Engineering & Open Source",
    description: "Architecting high-engagement web applications, AI tool integrations (Google Gemini API), and MERN-stack architectures with modern UX and robust backend security.",
    type: "work"
  },
  {
    period: "2023 - 2024",
    role: "Advanced Web & Algorithm Specialization",
    organization: "Project Development & Problem Solving",
    description: "Built 15+ full-stack and frontend projects, implemented algorithm visualizers, deepened knowledge in Data Structures & Algorithms, and developed high-performance animated clone experiences.",
    type: "milestone"
  },
  {
    period: "2021 - 2025",
    role: "Bachelor of Engineering (Computer Science)",
    organization: "Undergraduate Education",
    description: "Core coursework in Computer Networks, Database Management Systems, Operating Systems, Software Engineering, Object-Oriented Programming, and Machine Learning foundations.",
    type: "education"
  }
];

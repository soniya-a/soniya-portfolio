export interface ProjectScreenshot {
  src: string;
  stepLabel: string;
  caption: string;
}

export interface Project {
  id: "yatra-ai" | "raghabodha" | "ai-coder-analyzer" | "smart-rider";
  number: string;
  title: string;
  tagline: string;
  domain: string;
  year: string;
  statusTag: string;
  problem: string;
  solution: string;
  architectureFlow: string[];
  technologies: string[];
  screenshots: ProjectScreenshot[];
  heroImage: {
    src: string;
    alt: string;
    chromeLabel: string;
    fitClass: string;
  };
  benchmarkStatus: {
    dataset: string;
    evaluation: string;
    hardware: string;
    status: string;
  };
  githubUrl: string;
  caseStudyUrl: string;
}

export const featuredProjects: Project[] = [
  {
    id: "yatra-ai",
    number: "01",
    title: "YATRA AI",
    tagline:
      "AI-based WebXR Virtual Reality platform for real-time interview training, resume skill extraction, and career roadmaps",
    domain: "WebXR × Gemini RAG × Full-Stack",
    year: "2026",
    statusTag: "Major Project • Active",
    problem:
      "Traditional interview prep tools rely on static question banks without immersive 3D simulation, personalized resume skill grounding, or structured multi-round feedback.",
    solution:
      "A browser-based 3D WebXR and full-stack career platform parsing PDF/DOCX resumes, scoring job role matches, generating personalized roadmaps, and running both standard and VR interview rooms via Gemini API and RAG.",
    architectureFlow: [
      "Auth & Login",
      "Resume Skill Parser",
      "Job Match & Roadmap",
      "Gemini RAG Interviewer",
      "WebXR VR Room & Results",
    ],
    technologies: [
      "React.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "Python",
      "Gemini API",
      "RAG",
      "Supabase",
      "PostgreSQL",
      "WebXR",
    ],
    screenshots: [
      {
        src: "/projects/yatra-ai/login.png",
        stepLabel: "Login",
        caption: "Login — Entry portal for YATRA AI interview training",
      },
      {
        src: "/projects/yatra-ai/auth.png",
        stepLabel: "Auth",
        caption: "Auth — Supabase-backed session authentication",
      },
      {
        src: "/projects/yatra-ai/resume.png",
        stepLabel: "Resume",
        caption: "Resume — PDF/DOCX parsing & skill extraction",
      },
      {
        src: "/projects/yatra-ai/job-match.png",
        stepLabel: "Job Match",
        caption: "Job Match — Role alignment & skill-gap analysis",
      },
      {
        src: "/projects/yatra-ai/roadmap.png",
        stepLabel: "Roadmap",
        caption: "Roadmap — Personalized career & prep roadmap",
      },
      {
        src: "/projects/yatra-ai/results.png",
        stepLabel: "Results",
        caption: "Results — Multi-round evaluation & performance metrics",
      },
      {
        src: "/projects/yatra-ai/normal-interview.png",
        stepLabel: "Normal Interview",
        caption: "Normal Interview — Real-time AI Q&A session mode",
      },
      {
        src: "/projects/yatra-ai/vr-room.png",
        stepLabel: "VR Room",
        caption: "VR Room — Browser-based WebXR 3D interview environment",
      },
    ],
    heroImage: {
      src: "/projects/yatra-ai/vr-room.png",
      alt: "YATRA AI 3D WebXR virtual reality interview room",
      chromeLabel: "yatra-ai / vr-room",
      fitClass: "object-cover object-center",
    },
    benchmarkStatus: {
      dataset: "Parsed PDF/DOCX candidate resumes & role competency rubrics",
      evaluation: "Multi-round RAG question relevance & skill-match accuracy",
      hardware: "Browser WebXR 3D runtime + Node.js/Python REST backends",
      status: "Full-stack VR & standard interview workflows implemented",
    },
    githubUrl: "https://github.com/soniya-a/yatra-ai",
    caseStudyUrl: "/projects/yatra-ai",
  },
  {
    id: "raghabodha",
    number: "02",
    title: "RaghaBodha",
    tagline:
      "Full-stack Carnatic music practice web app combining librosa audio DSP with Google Gemini API coaching",
    domain: "Audio DSP × Gemini AI × Full-Stack",
    year: "2026",
    statusTag: "Deployed • Active",
    problem:
      "Indian classical music relies on continuous microtonal pitch variations (gamakas) and acoustic drone accompaniment that break conventional Western discrete-pitch transcription algorithms.",
    solution:
      "A full-stack FastAPI and React.js web platform using librosa for continuous vocal audio analysis, authenticated Supabase & PostgreSQL workflows, and Google Gemini API practice guidance deployed on Vercel and Render.",
    architectureFlow: [
      "Vocal Audio Input",
      "Librosa DSP & F0",
      "Swara & Raga Analysis",
      "Gemini Practice Coach",
      "Supabase & React UI",
    ],
    technologies: [
      "FastAPI",
      "React.js",
      "Google Gemini API",
      "librosa",
      "Supabase",
      "PostgreSQL",
      "Vercel / Render",
    ],
    screenshots: [
      {
        src: "/projects/raghabodha/login.png",
        stepLabel: "Login",
        caption: "Login — Authenticated student practice portal",
      },
      {
        src: "/projects/raghabodha/discover.png",
        stepLabel: "Discover",
        caption: "Discover — Carnatic raga exploration & library",
      },
      {
        src: "/projects/raghabodha/select-ragha.png",
        stepLabel: "Select Ragha",
        caption: "Select Ragha — Melakarta scale & raga selection",
      },
      {
        src: "/projects/raghabodha/ragha.png",
        stepLabel: "Ragha",
        caption: "Ragha — Live vocal recording & librosa DSP view",
      },
      {
        src: "/projects/raghabodha/result.png",
        stepLabel: "Result",
        caption: "Result — Intonation feedback & Gemini practice guidance",
      },
    ],
    heroImage: {
      src: "/projects/raghabodha/discover.png",
      alt: "RaghaBodha Carnatic music discovery and practice studio",
      chromeLabel: "raghabodha / discover",
      fitClass: "object-cover object-top",
    },
    benchmarkStatus: {
      dataset: "Carnatic classical recordings & 72 Melakarta scale mappings",
      evaluation: "Swara transition frequency & tonic normalization validation",
      hardware: "FastAPI backend on Render • React frontend on Vercel",
      status: "Full-stack app deployed • DSP & Gemini workflows active",
    },
    githubUrl: "https://github.com/soniya-a/raghabodha",
    caseStudyUrl: "/projects/raghabodha",
  },
  {
    id: "ai-coder-analyzer",
    number: "03",
    title: "AI Coder Analyzer",
    tagline:
      "Real-time productivity & focus monitoring app powered by Flask, OpenCV, and MediaPipe FaceMesh",
    domain: "OpenCV × MediaPipe × Flask",
    year: "2026",
    statusTag: "Vision Pipeline Active",
    problem:
      "Developers and students lose deep-work momentum to context switching and unmonitored distractions during long study or coding blocks where manual timers alone lack presence awareness.",
    solution:
      "A Flask computer-vision productivity application combining OpenCV frame capture with MediaPipe FaceMesh real-time face-presence detection, configurable 25/50-minute focus timers, and distraction-site controls.",
    architectureFlow: [
      "Webcam Stream",
      "OpenCV Preprocessing",
      "MediaPipe FaceMesh",
      "Presence & Timer Engine",
      "Focus Guard & Analytics",
    ],
    technologies: [
      "Python",
      "Flask",
      "OpenCV",
      "MediaPipe FaceMesh",
      "REST APIs",
    ],
    screenshots: [
      {
        src: "/projects/ai-coder-analyzer/login-page.png",
        stepLabel: "Login Page",
        caption: "Login Page — Deep-work session authentication",
      },
      {
        src: "/projects/ai-coder-analyzer/access-camera.png",
        stepLabel: "Access Camera",
        caption: "Access Camera — OpenCV & MediaPipe FaceMesh presence check",
      },
      {
        src: "/projects/ai-coder-analyzer/filters.png",
        stepLabel: "Filters",
        caption: "Filters — Configurable 25/50-min timers & site controls",
      },
      {
        src: "/projects/ai-coder-analyzer/blocked.png",
        stepLabel: "Blocked",
        caption: "Blocked — Active distraction-site enforcement screen",
      },
    ],
    heroImage: {
      src: "/projects/ai-coder-analyzer/login-page.png",
      alt: "AI Coder Analyzer focus workspace interface",
      chromeLabel: "ai-coder-analyzer / workspace",
      fitClass: "object-cover object-left-top",
    },
    benchmarkStatus: {
      dataset: "Live webcam study sessions & landmark presence confidence",
      evaluation: "Real-time face-presence accuracy & timer state consistency",
      hardware: "Local CPU inference via Flask + OpenCV video capture",
      status: "FaceMesh tracking, 25/50-min timers & distraction controls live",
    },
    githubUrl: "https://github.com/soniya-a/ai-coder-analyzer",
    caseStudyUrl: "/projects/ai-coder-analyzer",
  },
  {
    id: "smart-rider",
    number: "04",
    title: "Smart Rider",
    tagline:
      "Real-time YOLO & Roboflow vehicle hazard detection deployed on Raspberry Pi with gTTS audio alerts",
    domain: "Raspberry Pi × YOLO × Edge Safety",
    year: "2025",
    statusTag: "Edge Hardware Prototype",
    problem:
      "Two-wheeler and road riders face blind-spot obstacles and sudden surface hazards like potholes where cloud-dependent vision inference fails due to latency and cellular dead zones.",
    solution:
      "An offline edge-vision hazard detection system deploying a custom YOLO/Roboflow computer vision model on Raspberry Pi with OpenCV frame processing and real-time gTTS voice alerts.",
    architectureFlow: [
      "Road Camera Feed",
      "OpenCV Frame Pipeline",
      "YOLO / Roboflow Model",
      "Raspberry Pi Edge Node",
      "gTTS Audio Alert",
    ],
    technologies: [
      "Python",
      "OpenCV",
      "YOLO",
      "Roboflow",
      "Raspberry Pi",
      "gTTS",
    ],
    screenshots: [
      {
        src: "/projects/smart-rider/carwithckt.png",
        stepLabel: "Hardware Rig",
        caption: "Car With Circuit — Edge hardware prototype & wiring setup",
      },
      {
        src: "/projects/smart-rider/yolo.png",
        stepLabel: "YOLO Detection",
        caption: "YOLO — Real-time pothole & obstacle bounding-box output",
      },
    ],
    heroImage: {
      src: "/projects/smart-rider/carwithckt.png",
      alt: "Smart Rider Raspberry Pi edge hardware rig with camera module",
      chromeLabel: "smart-rider / rpi-rig",
      fitClass: "object-cover object-center",
    },
    benchmarkStatus: {
      dataset: "Curated pothole & road-obstacle frames labeled via Roboflow",
      evaluation: "On-device detection precision & frame-to-audio alert latency",
      hardware: "Raspberry Pi edge hardware with live camera module",
      status: "YOLO/Roboflow edge pipeline deployed with gTTS voice alerts",
    },
    githubUrl: "https://github.com/soniya-a/smart-rider",
    caseStudyUrl: "/projects/smart-rider",
  },
];

export interface AdditionalRepoItem {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  /** Replace with an exact repository URL when ready (defaults to main GitHub profile). */
  repoUrl: string;
}

/**
 * Easy-to-edit entries for the "More on GitHub" compact strip.
 * Swap in exact repository names, descriptions, and URLs whenever you add new repos.
 */
export const additionalGitHubBuilds: AdditionalRepoItem[] = [
  {
    id: "audio-dsp-labs",
    title: "Audio & Signal Labs",
    category: "DSP",
    description: "Pitch contour experiments, spectral filtering notebooks, and vocal preprocessing scripts.",
    tags: ["Python", "librosa", "SciPy"],
    repoUrl: "https://github.com/soniya-a",
  },
  {
    id: "cv-edge-experiments",
    title: "Vision & Edge Prototypes",
    category: "CV / IoT",
    description: "Lightweight OpenCV detectors, MediaPipe experiments, and ESP32 sensor sketches.",
    tags: ["OpenCV", "ESP32", "YOLO"],
    repoUrl: "https://github.com/soniya-a",
  },
  {
    id: "fullstack-mini-apps",
    title: "Web & AI Sandbox",
    category: "Full-Stack",
    description: "Hackathon prototypes, Gemini API utilities, React/Next.js experiments, and REST APIs.",
    tags: ["TypeScript", "FastAPI", "Gemini"],
    repoUrl: "https://github.com/soniya-a",
  },
];

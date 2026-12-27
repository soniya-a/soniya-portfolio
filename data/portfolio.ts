import type { Project } from "./projects";

export interface ArchitectureStage {
  id: string;
  step: string;
  label: string;
  shortLabel: string;
  technology: string;
  input: string;
  process: string;
  output: string;
  tradeoff: string;
}

export interface ArchitectureSystem {
  id: Project["id"];
  title: string;
  subtitle: string;
  badge: string;
  packetLabel: string;
  stages: ArchitectureStage[];
}

export const architectureSystems: ArchitectureSystem[] = [
  {
    id: "yatra-ai",
    title: "YATRA AI",
    subtitle: "WebXR 3D Interview & RAG Career Engine",
    badge: "WebXR + Gemini RAG",
    packetLabel: "Resume PDF → RAG Context → WebXR Room → Evaluation",
    stages: [
      {
        id: "ya-resume",
        step: "01",
        label: "Resume & Skill Extraction",
        shortLabel: "Resume Parse",
        technology: "Python + Node.js / Express",
        input: "Uploaded candidate PDF or DOCX resume.",
        process:
          "Extracts structured work history, projects, and technical skills, storing normalized profiles in Supabase PostgreSQL.",
        output: "Structured candidate skill graph & competency profile.",
        tradeoff:
          "Deterministic text extraction before LLM scoring keeps skill matching auditable.",
      },
      {
        id: "ya-match",
        step: "02",
        label: "Job Match & Roadmap",
        shortLabel: "Career Match",
        technology: "Gemini API + RAG + PostgreSQL",
        input: "Extracted skill graph + target job role descriptions.",
        process:
          "Computes role-readiness gaps via RAG retrieval and generates a personalized preparation roadmap.",
        output: "Ranked job match scores and milestone prep plan.",
        tradeoff:
          "Grounding recommendations in retrieved role rubrics prevents generic advice.",
      },
      {
        id: "ya-vr",
        step: "03",
        label: "Normal & WebXR VR Room",
        shortLabel: "WebXR Room",
        technology: "React.js + TypeScript + WebXR",
        input: "Candidate profile + selected interview mode (Normal or 3D VR).",
        process:
          "Renders an interactive browser-based 3D VR interview room via WebXR alongside dynamic Gemini-generated follow-up prompts.",
        output: "Live multi-round interview transcript and response timing.",
        tradeoff:
          "Browser-native WebXR delivers immersive spatial prep without requiring native VR installs.",
      },
      {
        id: "ya-eval",
        step: "04",
        label: "Multi-Round Evaluation",
        shortLabel: "Results",
        technology: "Gemini API + Supabase",
        input: "Complete interview Q&A transcript + role rubric.",
        process:
          "Scores technical depth, clarity, and role alignment across rounds and persists longitudinal results in PostgreSQL.",
        output: "Actionable evaluation report and readiness breakdown.",
        tradeoff:
          "Structured rubric scoring ensures consistent feedback across multiple practice attempts.",
      },
    ],
  },
  {
    id: "raghabodha",
    title: "RaghaBodha",
    subtitle: "Audio DSP + Gemini Pedagogical Engine",
    badge: "Audio DSP + Gemini",
    packetLabel: "Audio PCM → Librosa DSP → Gemini Coach → Supabase",
    stages: [
      {
        id: "rb-capture",
        step: "01",
        label: "Audio Capture & Auth",
        shortLabel: "Audio In",
        technology: "React.js + Supabase Auth",
        input: "Authenticated vocal practice recording or live microphone stream.",
        process:
          "Captures clean vocal audio through the React.js client and routes authenticated session payloads to FastAPI REST endpoints.",
        output: "Normalized audio buffer tied to user practice session.",
        tradeoff:
          "Streaming chunked uploads balances fast UI responsiveness with reliable FastAPI processing.",
      },
      {
        id: "rb-dsp",
        step: "02",
        label: "Librosa Audio DSP",
        shortLabel: "Audio DSP",
        technology: "librosa + SciPy Signal",
        input: "Raw floating-point vocal time-series waveform.",
        process:
          "Filters acoustic drone interference and runs continuous fundamental frequency (F0) contour extraction preserving microtonal gamakas.",
        output: "Continuous F0 frequency trajectory in Hz and relative cents.",
        tradeoff:
          "Spectral drone suppression avoids heavy separation models, keeping REST inference fast.",
      },
      {
        id: "rb-gemini",
        step: "03",
        label: "Raga & Gemini Coach",
        shortLabel: "Gemini AI",
        technology: "Google Gemini API + Python",
        input: "Normalized swara cent contour + Melakarta scale profile.",
        process:
          "Matches swara transitions against raga constraints and grounds Google Gemini API prompts on verified DSP metrics to generate actionable vocal feedback.",
        output: "Candidate raga alignment + personalized practice guidance.",
        tradeoff:
          "Grounding Gemini on deterministic librosa metrics prevents pitch hallucinations.",
      },
      {
        id: "rb-persist",
        step: "04",
        label: "Cloud Persistence",
        shortLabel: "PostgreSQL",
        technology: "Supabase + PostgreSQL + Vercel/Render",
        input: "Session metrics, pitch contour summaries, and feedback history.",
        process:
          "Stores structured practice logs in Supabase PostgreSQL while serving the React frontend on Vercel and FastAPI backend on Render.",
        output: "Persistent progress history and longitudinal intonation insights.",
        tradeoff:
          "Splitting Vercel static/edge UI and Render Python compute scales DSP independently.",
      },
    ],
  },
  {
    id: "ai-coder-analyzer",
    title: "AI Coder Analyzer",
    subtitle: "OpenCV + MediaPipe FaceMesh Focus Engine",
    badge: "OpenCV + MediaPipe",
    packetLabel: "Webcam → OpenCV → FaceMesh → Focus Timer State",
    stages: [
      {
        id: "aca-ingest",
        step: "01",
        label: "OpenCV Frame Capture",
        shortLabel: "OpenCV In",
        technology: "Python + OpenCV",
        input: "Real-time webcam video frames during coding/study sessions.",
        process:
          "Captures video frames via OpenCV, handles color-space conversion (BGR to RGB), and optimizes frame resolution for low CPU overhead.",
        output: "Calibrated RGB frame tensors streamed to landmark inference.",
        tradeoff:
          "Downscaling frame dimensions before landmark inference sustains smooth FPS on standard laptops.",
      },
      {
        id: "aca-cv",
        step: "02",
        label: "MediaPipe FaceMesh",
        shortLabel: "FaceMesh",
        technology: "MediaPipe FaceMesh",
        input: "Preprocessed RGB webcam frames.",
        process:
          "Extracts 468 3D facial landmarks in real time to verify active user presence and engagement at the workstation.",
        output: "Boolean face-presence confidence & facial orientation cues.",
        tradeoff:
          "On-device MediaPipe processing preserves full camera privacy—no video frames ever leave localhost.",
      },
      {
        id: "aca-timer",
        step: "03",
        label: "Deep-Work Timer Engine",
        shortLabel: "25/50m Timer",
        technology: "Flask + State Controller",
        input: "Real-time face-presence stream + selected Pomodoro preset.",
        process:
          "Synchronizes configurable 25-minute and 50-minute focus intervals with presence checks to track authentic deep-work minutes.",
        output: "Active session state, pause triggers, and focus telemetry.",
        tradeoff:
          "Configurable 25/50-minute presets adapt to both rapid sprint debugging and deep system study.",
      },
      {
        id: "aca-guard",
        step: "04",
        label: "Distraction Control & UI",
        shortLabel: "Focus Guard",
        technology: "Flask + Distraction Site Controls",
        input: "Session status + configured distraction domain blocklist.",
        process:
          "Enforces distraction-site controls during active focus blocks and surfaces clean session summaries through the Flask web interface.",
        output: "Protected deep-work window and verifiable session completion log.",
        tradeoff:
          "Deterministic rule-based site blocking avoids heavy browser-extension telemetry.",
      },
    ],
  },
  {
    id: "smart-rider",
    title: "Smart Rider",
    subtitle: "Raspberry Pi Edge Hazard & Audio Alert System",
    badge: "Raspberry Pi Edge",
    packetLabel: "Camera → OpenCV → YOLO/Roboflow → gTTS Alert",
    stages: [
      {
        id: "sr-cam",
        step: "01",
        label: "Road Frame Acquisition",
        shortLabel: "Camera In",
        technology: "Raspberry Pi + OpenCV",
        input: "Live forward/blind-spot road video stream.",
        process:
          "Grabs continuous road frames on Raspberry Pi using OpenCV and applies lightweight frame resizing for real-time edge throughput.",
        output: "Preprocessed road scene frames ready for object inference.",
        tradeoff:
          "Local frame capture avoids wireless camera streaming lag on the road.",
      },
      {
        id: "sr-yolo",
        step: "02",
        label: "YOLO / Roboflow Detection",
        shortLabel: "YOLO Edge",
        technology: "YOLO + Roboflow Custom Dataset",
        input: "Preprocessed road scene frames.",
        process:
          "Runs a custom-trained YOLO/Roboflow computer vision detector tuned specifically for potholes, road obstacles, and hazard bounding boxes.",
        output: "Class labels, bounding coordinates, and confidence scores.",
        tradeoff:
          "Roboflow-curated domain classes outperform generic COCO weights on local pothole detection.",
      },
      {
        id: "sr-rpi",
        step: "03",
        label: "Raspberry Pi Risk Filter",
        shortLabel: "Raspberry Pi",
        technology: "Python on Raspberry Pi",
        input: "Frame-by-frame hazard bounding boxes and confidence scores.",
        process:
          "Applies spatial region-of-interest filtering and alert cooldowns so riders are warned only for genuine path hazards without alert fatigue.",
        output: "Debounced hazard trigger event with obstacle category.",
        tradeoff:
          "Cooldown debouncing prevents repetitive audio spam over consecutive video frames.",
      },
      {
        id: "sr-gtts",
        step: "04",
        label: "gTTS Voice Hazard Alert",
        shortLabel: "gTTS Alert",
        technology: "gTTS + Edge Audio Output",
        input: "Verified hazard class (pothole / obstacle).",
        process:
          "Synthesizes clear spoken warnings using gTTS and plays immediate audio cues so the rider keeps full visual attention on the road.",
        output: "Hands-free spoken obstacle warning in real time.",
        tradeoff:
          "Spoken audio alerts eliminate dangerous screen glances required by dashboard UIs.",
      },
    ],
  },
];

export interface SkillItem {
  name: string;
  context: string;
  projects: Project["id"][];
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  skills: SkillItem[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: "ai-ml",
    title: "AI & ML",
    subtitle: "Computer vision, audio DSP, and LLM/RAG workflows",
    skills: [
      {
        name: "Google Gemini API & RAG",
        context:
          "Multi-round interview evaluation, roadmap generation, and Carnatic vocal coaching",
        projects: ["yatra-ai", "raghabodha"],
      },
      {
        name: "OpenCV",
        context:
          "Real-time webcam preprocessing and edge road-frame video pipelines",
        projects: ["ai-coder-analyzer", "smart-rider"],
      },
      {
        name: "MediaPipe FaceMesh",
        context:
          "468-landmark facial presence detection for deep-work focus monitoring",
        projects: ["ai-coder-analyzer"],
      },
      {
        name: "YOLO & Roboflow",
        context:
          "Custom-trained pothole and obstacle detection deployed on edge hardware",
        projects: ["smart-rider"],
      },
      {
        name: "Librosa Audio DSP",
        context:
          "Continuous Carnatic pitch analysis, filtering, and swara feature extraction",
        projects: ["raghabodha"],
      },
    ],
  },
  {
    id: "software-cloud",
    title: "Software & Cloud",
    subtitle: "Full-stack Python/Node backends, React/WebXR UIs, and databases",
    skills: [
      {
        name: "React.js, TypeScript & WebXR",
        context:
          "Browser 3D VR interview rooms, interactive audio UIs, and editorial web apps",
        projects: ["yatra-ai", "raghabodha"],
      },
      {
        name: "Python, FastAPI & Flask",
        context:
          "REST APIs for audio DSP (FastAPI), resume parsing, and vision focus tracking (Flask)",
        projects: ["yatra-ai", "raghabodha", "ai-coder-analyzer", "smart-rider"],
      },
      {
        name: "Node.js & Express.js",
        context:
          "Full-stack interview orchestration APIs and career-matching backend services",
        projects: ["yatra-ai"],
      },
      {
        name: "Supabase & PostgreSQL",
        context:
          "Authenticated user workflows, candidate profiles, and practice telemetry storage",
        projects: ["yatra-ai", "raghabodha"],
      },
      {
        name: "Vercel, Render & Git",
        context:
          "Production split deployment for full-stack frontend and Python inference APIs",
        projects: ["yatra-ai", "raghabodha"],
      },
    ],
  },
  {
    id: "signals-edge",
    title: "Signals & Edge",
    subtitle: "Raspberry Pi compute, ESP32 sensors, and hardware interfacing",
    skills: [
      {
        name: "Raspberry Pi Edge Deployment",
        context:
          "Real-time on-device YOLO/OpenCV road hazard detection with gTTS voice alerts",
        projects: ["smart-rider"],
      },
      {
        name: "ESP32 & Flex Sensors",
        context:
          "Real-time gesture-to-voice IoT signal capture and classification (Mindsetcraft Labs)",
        projects: ["smart-rider"],
      },
      {
        name: "gTTS & Edge Audio Alerts",
        context:
          "Low-distraction spoken hazard warnings triggered by vision detections",
        projects: ["smart-rider"],
      },
      {
        name: "Digital Signal Processing",
        context:
          "Spectral noise suppression, F0 tracking, and sensor signal conditioning",
        projects: ["raghabodha"],
      },
      {
        name: "Hardware Interfacing & Debugging",
        context:
          "Sensor data acquisition, module integration, and functional bench testing",
        projects: ["smart-rider"],
      },
    ],
  },
];

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  organizationUrl?: string;
  logo?: string;
  type: "Education" | "Internship" | "Experience" | "Training";
  summary: string;
  highlights: string[];
}

export const experienceTimeline: ExperienceItem[] = [
  {
    id: "mit-mysore",
    period: "2024 – 2027",
    role: "B.E., Electronics & Communication Engineering",
    organization: "Maharaja Institute of Technology Mysore",
    type: "Education",
    summary:
      "Pursuing Bachelor of Engineering in Electronics & Communication Engineering while building Python applications, applied AI/computer vision workflows, WebXR full-stack apps, and embedded IoT hardware systems.",
    highlights: [
      "Applied AI & Computer Vision",
      "Embedded IoT",
      "Full-Stack Systems",
    ],
  },
  {
    id: "ethnotech-genai",
    period: "3-MONTH COURSE",
    role: "Generative AI & Data Science Training",
    organization: "Ethnotech Academy",
    organizationUrl: "https://www.linkedin.com/company/ethnotech-academic-solutions/",
    logo: "/logos/ethnotech.png",
    type: "Training",
    summary:
      "Completed a 3-month program covering Generative AI, Data Science, Machine Learning fundamentals, and core ML libraries. Built two applied projects during this training, including the AI Coder Analyzer mini-project.",
    highlights: ["Generative AI", "Data Science & ML", "AI Coder Analyzer"],
  },
  {
    id: "mindsetcraft",
    period: "Jan – Apr 2024",
    role: "Internet of Things (IoT) Intern",
    organization: "Mindsetcraft Labs Pvt. Ltd.",
    type: "Internship",
    summary:
      "Built a real-time Industrial IoT gesture-to-voice prototype on ESP32 using 4 flex sensors, interfacing a 16×2 LCD, GSM module, and voice output; handled sensor acquisition, testing, and circuit debugging.",
    highlights: ["ESP32", "Flex Sensors", "Gesture-to-Voice IoT"],
  },
  {
    id: "yanerax",
    period: "Engineering Track",
    role: "Embedded & Software Prototyping",
    organization: "Yanerax Labs Solutions",
    type: "Experience",
    summary:
      "Worked on applied hardware-software engineering workflows, bridging sensor integration with software system architecture and testing.",
    highlights: ["Embedded Prototyping", "Software Integration", "Testing"],
  },
  {
    id: "jss-mysore",
    period: "Aug 2021 – Aug 2024",
    role: "Higher National Diploma, Electrical, Electronics & Communications Engineering",
    organization: "JSS College for Women, Mysore",
    type: "Education",
    summary:
      "Built strong hands-on foundations in electronic circuits, microcontroller interfacing, instrumentation, and communication systems prior to the B.E. program.",
    highlights: [
      "Electronic Circuits",
      "Microcontrollers",
      "Hardware Instrumentation",
    ],
  },
];

export type AchievementCategory = "hackathons" | "certifications";

export interface AchievementItem {
  id: string;
  title: string;
  subtitle: string;
  issuer: string;
  date: string;
  category: AchievementCategory;
  credentialCode?: string;
  coverImage?: string;
  previewImage?: string;
  originalUrl: string;
  originalLabel: string;
  isExternal?: boolean;
  isBadgePowerpack?: boolean;
  badges?: string[];
}

export const achievements: AchievementItem[] = [
  {
    id: "haxlr8-2-0",
    title: "HAXLR8 2.0",
    subtitle: "24-Hour Hackathon · Participation",
    issuer: "Dept. of ECE, MIT Mysore",
    date: "Oct 17–18, 2025",
    category: "hackathons",
    coverImage: "/certificates/covers/haxlr8-cover.png",
    previewImage: "/hackathons/haxlr8-2-0.jpg",
    originalUrl: "/hackathons/haxlr8-2-0.pdf",
    originalLabel: "View Original",
  },
  {
    id: "xypher-hackathon",
    title: "XYPHER Hackathon",
    subtitle: "Participation",
    issuer: "Dept. of CSE-AI, MIT Mysore & IEEE",
    date: "Mar 27–28, 2026",
    category: "hackathons",
    coverImage: "/certificates/covers/xypher-cover.png",
    previewImage: "/hackathons/xypher-hackathon.jpg",
    originalUrl: "/hackathons/xypher-hackathon.pdf",
    originalLabel: "View Original",
  },
  {
    id: "vibathon-2026",
    title: "Vibathon 2026",
    subtitle: "Technical Innovation Event · Participation",
    issuer: "Dept. of CS & BS, MIT Mysore",
    date: "May 9, 2026",
    category: "hackathons",
    coverImage: "/certificates/covers/vibathon-cover.png",
    previewImage: "/hackathons/vibathon-2026.jpeg",
    originalUrl: "/hackathons/vibathon-2026.jpeg",
    originalLabel: "View Original",
  },
  {
    id: "simplilearn-software-testing",
    title: "Introduction to Software Testing",
    subtitle: "Course Completion",
    issuer: "Simplilearn SkillUP",
    date: "Nov 12, 2026",
    category: "certifications",
    credentialCode: "11022316",
    coverImage: "/certificates/covers/software-testing-cover.png",
    previewImage: "/certificates/simplilearn-software-testing.jpg",
    originalUrl: "/certificates/simplilearn-software-testing.jpg",
    originalLabel: "View Original",
  },
  {
    id: "anthropic-mcp",
    title: "Introduction to Model Context Protocol",
    subtitle: "Course Completion",
    issuer: "Anthropic",
    date: "Completed",
    category: "certifications",
    coverImage: "/certificates/covers/anthropic-mcp-cover.png",
    previewImage: "/certificates/anthropic-mcp.jpg",
    originalUrl: "/certificates/anthropic-mcp.jpg",
    originalLabel: "View Original",
  },
  {
    id: "google-ml-crash-course",
    title: "Google ML Crash Course",
    subtitle: "11 / 11 Module Badges · Regression to Neural Networks",
    issuer: "Google for Developers",
    date: "Google Dev",
    category: "certifications",
    coverImage: "/certificates/covers/google-mlcc-cover.png",
    originalUrl: "https://me.developers.google.com/",
    originalLabel: "Verify Profile",
    isExternal: true,
    isBadgePowerpack: true,
  },
];

export interface ResumeTrack {
  id: "ai-software" | "embedded-ece";
  label: string;
  shortLabel: string;
  subtitle: string;
  url: string;
}

export const resumeTracks: ResumeTrack[] = [
  {
    id: "ai-software",
    label: "AI & Software Resume (PDF)",
    shortLabel: "AI & Software",
    subtitle: "Python · Applied AI & CV · Full-Stack · LLMs & RAG",
    url: "/resume.pdf",
  },
  {
    id: "embedded-ece",
    label: "Electronics & Embedded Resume (PDF)",
    shortLabel: "Electronics & Embedded",
    subtitle: "ESP32 · Raspberry Pi · IoT · Edge AI & Hardware",
    url: "/resume-embedded-ece.pdf",
  },
];

export const profileConfig = {
  name: "Soniya J",
  displayName: "SONIYA J",
  email: "jsoniyasonu0410@gmail.com",
  githubHandle: "@soniya-a",
  githubUrl: "https://github.com/soniya-a",
  linkedinUrl: "https://linkedin.com/in/soniyaj10",
  linkedinConnections: "2,000+ LinkedIn Connections",
  resumeUrl: "/resume.pdf",
  resumeEmbeddedUrl: "/resume-embedded-ece.pdf",
  portraitUrl: "/soniya.png",
  availability: "Open for 2027 AI, Software & Embedded Roles",
};

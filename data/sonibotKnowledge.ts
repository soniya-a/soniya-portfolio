import { profileConfig, resumeTracks } from "@/data/portfolio";

export interface QuickLink {
  label: string;
  href: string;
  external?: boolean;
  sectionId?: string;
  copyEmail?: boolean;
}

export interface BotAnswer {
  text: string;
  links?: QuickLink[];
}

export const STARTER_CHIPS = [
  "Which roles is Soniya open to?",
  "Best Projects?",
  "Tell me about YATRA AI",
  "Credentials & Training",
  "Hire / Contact Soniya",
] as const;

const DUAL_RESUME_LINKS: QuickLink[] = resumeTracks.map((track) => ({
  label: track.label,
  href: track.url,
  external: true,
}));

const HIRE_AND_ROLES_LINKS: QuickLink[] = [
  ...DUAL_RESUME_LINKS,
  {
    label: `Copy Email`,
    href: `mailto:${profileConfig.email}`,
    copyEmail: true,
  },
  {
    label: "LinkedIn",
    href: profileConfig.linkedinUrl,
    external: true,
  },
  {
    label: "GitHub",
    href: profileConfig.githubUrl,
    external: true,
  },
];

/**
 * 100% Grounded Knowledge Engine — strictly sourced from Soniya's two resumes:
 * - /resume.pdf (AI & Software track)
 * - /resume-embedded-ece.pdf (Electronics, Embedded & IoT track)
 */
export function answerQuestion(rawQuery: string): BotAnswer {
  const q = rawQuery.toLowerCase().trim();

  if (/yatra|vr|webxr|interview|rag\s*career|resume\s*parse/.test(q)) {
    return {
      text: "YATRA AI is a browser-based 3D WebXR interview training & career recommendation platform. It parses PDF/DOCX resumes, extracts candidate skills, and runs LLM/RAG-powered question generation and multi-round evaluation backed by Supabase and PostgreSQL.",
      links: [
        { label: "YATRA AI Case Study", href: "/projects/yatra-ai" },
        { label: "GitHub Profile", href: profileConfig.githubUrl, external: true },
      ],
    };
  }

  if (/ragha|carnatic|music|librosa|dsp|audio|gamaka|swara/.test(q)) {
    return {
      text: "RaghaBodha is a full-stack Carnatic music practice web app combining librosa audio analysis with Google Gemini API practice guidance, authenticated Supabase & PostgreSQL workflows, and FastAPI/React.js deployed on Render and Vercel.",
      links: [{ label: "RaghaBodha Case Study", href: "/projects/raghabodha" }],
    };
  }

  if (/coder|analyzer|focus|mediapipe|flask|facemesh|pomodoro/.test(q)) {
    return {
      text: "AI Coder Analyzer is a productivity monitoring web app built with Python, Flask, OpenCV, and MediaPipe FaceMesh — featuring real-time face-presence checks, configurable 25/50-minute focus timers, and distraction-site controls.",
      links: [
        { label: "AI Coder Analyzer", href: "/projects/ai-coder-analyzer" },
      ],
    };
  }

  if (/smart\s*rider|rider|vehicle\s*safety|mpu6050|sim800l|gsm|pothole|gtts/.test(q)) {
    return {
      text: "Smart Rider (AI-Powered Vehicle Safety Gadget) deploys a real-time YOLO/Roboflow computer vision detector on Raspberry Pi 3B+ with Pi Camera, OpenCV, and gTTS audio/LED alerts. The embedded build adds MPU6050 motion & shock sensors with automated SIM800L GSM SOS SMS alerts.",
      links: [
        { label: "Smart Rider Case Study", href: "/projects/smart-rider" },
        ...DUAL_RESUME_LINKS,
      ],
    };
  }

  if (/rover|irrigation|farm|soil\s*moisture|esp32-cam|blynk/.test(q)) {
    return {
      text: "From Soniya's Electronics & Embedded resume: Autonomous Crop Irrigation & Farm Surveillance Rover — uses ESP32, a soil moisture sensor, and a relay-controlled pump to water only dry plants, plus ESP32-CAM monitoring with automated photo alerts via Blynk IoT.",
      links: [
        {
          label: "Electronics & Embedded Resume (PDF)",
          href: profileConfig.resumeEmbeddedUrl,
          external: true,
        },
        { label: "GitHub Profile", href: profileConfig.githubUrl, external: true },
      ],
    };
  }

  if (/best|project|built|work|portfolio|flagship|showcase/.test(q)) {
    return {
      text: "Projects across both resumes:\n• YATRA AI — WebXR 3D interview & RAG career platform\n• RaghaBodha — librosa audio analysis + Gemini API coaching\n• AI Coder Analyzer — OpenCV + MediaPipe FaceMesh + Flask\n• Smart Rider — Raspberry Pi 3B+ + YOLO + MPU6050/SIM800L safety\n• Autonomous Crop Irrigation & Farm Surveillance Rover — ESP32 + ESP32-CAM + Blynk IoT",
      links: [
        { label: "Jump to Work", href: "#work", sectionId: "#work" },
        { label: "YATRA AI", href: "/projects/yatra-ai" },
        { label: "RaghaBodha", href: "/projects/raghabodha" },
      ],
    };
  }

  if (/hack|cert|badge|award|credential|haxlr|xypher|vibathon|simplilearn|anthropic|mcp|google ml|11022316|ethnotech|training/.test(q)) {
    return {
      text: "Certifications & Training (from both resumes):\n• Generative AI & Data Science Training — Ethnotech Academy (3-month course in Generative AI, Data Science, and ML fundamentals, including building AI Coder Analyzer)\n• Introduction to Model Context Protocol (MCP) — Anthropic\n• Machine Learning Crash Course — Google for Developers\n• Introduction to Software Testing — Simplilearn SkillUP (ID: 11022316)\n\nHackathons:\n• HAXLR8 2.0 (MIT Mysore ECE · Oct 17–18, 2025)\n• XYPHER Hackathon (CSE-AI & IEEE · Mar 27–28, 2026)\n• Vibathon 2026 (CS & BS, MIT Mysore · May 9, 2026)",
      links: [
        { label: "View Credentials", href: "#achievements", sectionId: "#achievements" },
        { label: "View Experience", href: "#experience", sectionId: "#experience" },
      ],
    };
  }

  if (/edu|college|degree|study|mit|jss|diploma|intern|exp|mindset|yanerax|journey|work history/.test(q)) {
    return {
      text: "Education:\n• Maharaja Institute of Technology Mysore — B.E., Electronics & Communication Engineering (2024–2027)\n• JSS College for Women, Mysore — Higher National Diploma, ECE (Aug 2021–Aug 2024)\n\nExperience & Training:\n• Mindsetcraft Labs Pvt. Ltd. — IoT Intern (Jan–Apr 2024 · ESP32, 4 flex sensors, 16×2 LCD, GSM & voice output)\n• Ethnotech Academy — Generative AI & Data Science Training (3-month course in Generative AI, Data Science, and ML fundamentals, including building AI Coder Analyzer)\n• Yanerax Labs Solutions — Embedded & Software Prototyping",
      links: [
        { label: "View Experience", href: "#experience", sectionId: "#experience" },
        ...DUAL_RESUME_LINKS,
      ],
    };
  }

  if (/open\s*role|which\s*role|target\s*role|what\s*role|hire|contact|email|mail|reach|linkedin|github|resume|cv|connect|role|job|position/.test(q)) {
    return {
      text: `Soniya is open to 2027 roles & internships grounded across both resumes:\n\nAI / Software / Full-Stack:\n• Python Developer\n• Applied AI & Computer Vision Engineer\n• Full-Stack Web Developer (React.js, TypeScript, Node.js, Express.js, Flask, FastAPI)\n• LLMs & RAG Application Engineer\n\nElectronics / Embedded / IoT:\n• Electronics & Embedded Systems Engineer\n• IoT Prototyping Engineer (ESP32, ESP32-CAM, Raspberry Pi 3B+, Blynk IoT)\n• Hardware Prototyping, Sensor Integration & Testing\n• Edge AI Engineer (OpenCV, YOLO, Roboflow, MediaPipe)\n\nEmail: ${profileConfig.email}`,
      links: HIRE_AND_ROLES_LINKS,
    };
  }

  if (/skill|stack|tech|tool|python|react|node|supabase|postgres|opencv|esp32|raspberry|i2c|uart|arduino/.test(q)) {
    return {
      text: "AI & Software Track:\n• Languages: Python, JavaScript, TypeScript, SQL\n• AI/CV: OpenCV, YOLO, Roboflow, MediaPipe, Gemini API, MCP, RAG, NLP, scikit-learn\n• Web & Data: React.js, Node.js, Express.js, Flask, FastAPI, Streamlit, PostgreSQL, Supabase, Firebase, NumPy, Pandas, Matplotlib, Vercel, Render\n\nElectronics & Embedded Track:\n• Hardware: ESP32, ESP32-CAM, Raspberry Pi 3B+, MPU6050 (IMU), Soil Moisture/Flex/Shock Sensors, SIM800L GSM, Relay Module, 16×2 LCD\n• Protocols: Arduino IDE, RPi.GPIO, I2C (smbus), UART (pySerial), Blynk IoT",
      links: [
        { label: "Explore Toolkit", href: "#skills", sectionId: "#skills" },
        ...DUAL_RESUME_LINKS,
      ],
    };
  }

  if (/^(hi|hey|hello|yo|sup|hola|namaste)\b/.test(q)) {
    return {
      text: "Hey there! I'm SoniBot — Soniya's grounded portfolio assistant. Ask me which roles she's open to, browse both her AI/Software and Electronics/Embedded resumes, or explore her projects and credentials!",
      links: [
        { label: "View Projects", href: "#work", sectionId: "#work" },
        ...DUAL_RESUME_LINKS,
      ],
    };
  }

  return {
    text: "I only answer with verified facts from Soniya's two resumes and portfolio! Ask about open roles across AI/Software and Electronics/Embedded, her projects (YATRA AI, RaghaBodha, AI Coder Analyzer, Smart Rider, Farm Rover), Ethnotech Academy training, certifications, or how to contact her.",
    links: [
      { label: "Jump to Work", href: "#work", sectionId: "#work" },
      { label: "Contact Soniya", href: "#contact", sectionId: "#contact" },
      ...DUAL_RESUME_LINKS,
    ],
  };
}

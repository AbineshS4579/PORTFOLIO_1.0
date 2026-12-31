export const portfolioData = {
  personalInfo: {
    name: "Abinesh S",
    title: "B.Tech – Artificial Intelligence and Data Science",
    degree: "B.Tech – Artificial Intelligence and Data Science",
    college: "Knowledge Institute of Technology, Salem",
    graduation: "2024–2028",
    cgpa: "7.947",
    phone: "7358025991",
    email: "abinesh781845@gmail.com",
    resumeUrl: "/resume/Abinesh_S_Resume.pdf",
    socials: {
      linkedin: "https://www.linkedin.com/in/abinesh-s4579",
      github: "https://github.com/abineshs4579",
      leetcode: "https://leetcode.com/u/ABINESH_4579/",
      kattis: "https://open.kattis.com/users/abinesh-s",
      x: "https://x.com/AbineshS68385"
    },
    aboutLong: "I am Abinesh S, a B.Tech Artificial Intelligence and Data Science student at Knowledge Institute of Technology, Salem (2024–2028), with a CGPA of 7.947.\n\nMy area of interest is DevOps and Cloud Computing. I work with Java, OOP, C, Git, GitHub, Microsoft Azure and MySQL.\n\nI am curious to learn new technologies and explore AI. I enjoy building projects, and I want to grow my skills in how software is built, deployed and run in the cloud.",
    aboutParagraphs: [
      "I am Abinesh S, a B.Tech Artificial Intelligence and Data Science student at Knowledge Institute of Technology, Salem (2024–2028), with a CGPA of 7.947.",
      "My area of interest is DevOps and Cloud Computing. I work with Java, OOP, C, Git, GitHub, Microsoft Azure and MySQL.",
      "I am curious to learn new technologies and explore AI. I enjoy building projects, and I want to grow my skills in how software is built, deployed and run in the cloud."
    ]
  },
  skills: {
    groups: [
      {
        title: "Programming",
        items: ["Java", "OOP", "C"]
      },
      {
        title: "Cloud",
        items: ["Microsoft Azure"]
      },
      {
        title: "Tools and Database",
        items: ["Git", "GitHub", "MySQL"]
      }
    ],
    usage: {
      Java: "Complaint Management (java-project): Java 17 Swing launcher, embedded REST API server, and JDBC/HikariCP backend.",
      OOP: "Complaint Management (java-project): structured into model POJOs, DAO, service, controller, and utility classes.",
      C: "Not used in the 7 listed project repositories.",
      "Microsoft Azure": "ShopKaro (shopkaro): .github/workflows/azure-webapps-node.yml Azure Web App deployment workflow.",
      Git: "Version control used across all 7 listed project repositories.",
      GitHub: "Hosts all 7 project repos (6 personal, Vyronex team repo) plus GitHub Actions workflows in ShopKaro.",
      MySQL: "Complaint Management (java-project): complaint_db schema (users, complaints, departments, status history, comments, sessions)."
    },
    statement: "Curious to learn new technologies and explore AI."
  },
  projects: [
    {
      id: "shopkaro",
      title: "ShopKaro",
      subtitle: "E-Commerce Storefront & Auth API",
      type: "Full-Stack Web Application",
      description: "Full-stack e-commerce web application pairing a React and Vite storefront (ShopForge) with a Node.js, Express, and MongoDB authentication backend. Includes lazy-loaded product browsing, shopping cart management, JWT-based user accounts, and GitHub Actions deployment workflows.",
      features: [
        "Category filtering, search, and sorting across products",
        "Product detail pages and shopping cart with quantity updates",
        "User registration and login with bcrypt password hashing and JWT",
        "Lazy-loaded routes with React Router and GitHub Actions workflows"
      ],
      technologies: ["React", "Vite", "React Router", "Node.js", "Express", "MongoDB", "Mongoose", "JWT", "bcryptjs", "GitHub Actions"],
      image: "/projects/shopkaro.webp",
      imageNote: "Screenshot of built ShopKaro storefront frontend",
      liveUrl: "",
      githubUrl: "https://github.com/AbineshS4579/shopkaro"
    },
    {
      id: "finsakthi",
      title: "Financial Literacy & Credit Readiness Evaluator for Women",
      subtitle: "FinSakthi",
      type: "Full-Stack Web Application",
      description: "Developed a web application empowering rural and semi-urban women with financial literacy, credit simulation, micro-loan readiness checks, and government scheme guidance. Designed the platform to provide accessible financial information through a user-friendly web interface.",
      features: [
        "Rule-based credit score simulator (0–100) with risk levels",
        "Micro-loan readiness checker (EMI ratio) and EMI calculator",
        "Financial goal planner, learning module with quiz, and keyword chatbot",
        "Government scheme guidance (PMJDY, Mudra Yojana, Stand-Up India) and voice assistant"
      ],
      technologies: ["React 18", "React Router", "CSS", "Node.js", "Express", "CORS", "JSON Storage"],
      image: "/projects/finsakthi.webp",
      imageNote: "Screenshot of live FinSakthi web app",
      liveUrl: "https://finsakthi.vercel.app/",
      githubUrl: "https://github.com/AbineshS4579/finsakthi"
    },
    {
      id: "rentalhub",
      title: "Rental Hub",
      subtitle: "Equipment Rental Marketplace",
      type: "Full-Stack Web Application",
      description: "Equipment-rental marketplace built with React, Vite, Express, and MongoDB featuring role-based customer, owner, and admin workflows. Supports date-aware booking, temporary reservation holds, mock payments, equipment swaps, delivery tracking, and deposit/return flows.",
      features: [
        "Separate reusable equipment types and owner-listed physical assets across 8 categories",
        "English, Hindi, and Tamil catalog search with prices displayed in INR",
        "Date-aware bookings, reservation holds, equipment swaps, and return/deposit tracking",
        "Idempotency-Key persistence, append-only mock payment ledger, and optional Razorpay mode"
      ],
      technologies: ["React", "Vite", "React Router", "Axios", "Node.js", "Express", "MongoDB", "Mongoose", "JWT", "bcryptjs"],
      image: "/projects/rentalhub.webp",
      imageNote: "Screenshot of built Rental Hub frontend",
      liveUrl: "",
      githubUrl: "https://github.com/AbineshS4579/rentalhub"
    },
    {
      id: "sketch-to-beautiful-sketch",
      title: "Sketch-to-Beautiful-Sketch",
      subtitle: "AI Sketch Refinement Studio",
      type: "AI Web Application",
      description: "Interactive web studio that transforms hand-drawn or uploaded sketches into refined artwork and technical drawings using the Gemini API. Offers six distinct artistic styles, a before/after comparison slider, conversion history, and an interactive tutorial.",
      features: [
        "Draw directly on an HTML5 canvas or upload existing sketch images",
        "Six styles: Graphite Pencil, Ink & Watercolor, Concept Painting, Draft Blueprint, Anime, Charcoal",
        "Before/after comparison slider, custom prompt tweaks, and download output",
        "Local conversion history drawer and interactive tutorial presets"
      ],
      technologies: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "Express", "Gemini API", "Motion"],
      image: "/projects/sketch-to-beautiful-sketch.webp",
      imageNote: "Screenshot of built Sketch-to-Beautiful-Sketch studio UI",
      liveUrl: "",
      githubUrl: "https://github.com/AbineshS4579/Sketch-to-Beautiful-Sketch"
    },
    {
      id: "complaint-management",
      title: "Complaint Management",
      subtitle: "Java Swing + REST + React System",
      type: "Desktop & Web Application",
      description: "Complaint management system combining a Java 17 Swing desktop launcher and embedded REST API server (JDBC + HikariCP + MySQL) with a React and Vite web frontend. Enables users to submit and track complaints while admins manage assignments, status updates, and resolutions.",
      features: [
        "User registration, login, logout, and server-side BCrypt + session token auth",
        "Submit complaints with category/priority, track status history, and post comments",
        "Admin dashboard for filtering, assigning departments/agents, resolving, and archiving",
        "MySQL schema with users, complaints, departments, status history, comments, and sessions"
      ],
      technologies: ["Java 17", "Java Swing", "Maven", "MySQL", "JDBC", "HikariCP", "Gson", "BCrypt", "React", "Vite"],
      image: "/projects/complaint-management.webp",
      imageNote: "Screenshot of built Complaint Management frontend",
      liveUrl: "",
      githubUrl: "https://github.com/AbineshS4579/java-project"
    },
    {
      id: "speech-to-english",
      title: "Speech to English",
      subtitle: "Real-Time Voice Translator",
      type: "AI Web Application",
      description: "Voice translation web app that listens to spoken audio across dozens of languages and translates it into natural, fluent English using the Gemini API. Includes continuous conversation mode, text-to-speech playback, accent selection, and exportable history.",
      features: [
        "Real-time speech capture supporting 95+ selectable languages plus auto-detect",
        "English translation refinement with grammar feedback and accent options",
        "Continuous conversation mode and automatic Text-to-Speech playback",
        "Persistent local translation history with light/dark theme toggle"
      ],
      technologies: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "Express", "Gemini API", "Web Speech API"],
      image: "/projects/speech-to-english.webp",
      imageNote: "Screenshot of built Speech to English translator UI",
      liveUrl: "",
      githubUrl: "https://github.com/AbineshS4579/Speech-to-English-Translato"
    },
    {
      id: "vyronex",
      title: "Vyronex",
      subtitle: "Team Hackathon Project (Contributor)",
      type: "AI & Computer Vision Platform",
      description: "Team hackathon project (contributed) delivering computer-vision and machine-learning biomechanical movement-risk screening, kinematics tracking, and athletic analytics. Combines live webcam and uploaded video squat analysis with SHAP explanations, expert review, AI coaching, and PDF reports.",
      features: [
        "Live webcam WebSocket stream and video upload squat analysis with view-aware alignment checks",
        "GroupKFold ML risk classification with SHAP feature explanations and athlete feedback",
        "Expert review queue with champion-challenger safe retraining and model registry",
        "AI biomechanical coach assistant, interactive body map, history trends, and PDF export"
      ],
      technologies: ["FastAPI", "Python", "HTML/CSS/JS", "MediaPipe", "OpenCV", "scikit-learn", "SHAP", "MongoDB", "Docker", "ReportLab", "Anthropic Claude"],
      image: "/projects/vyronex.webp",
      imageNote: "Screenshot of Vyronex frontend landing page",
      liveUrl: "",
      githubUrl: "https://github.com/ABHISHEK-B2005/vyronex"
    }
  ],
  codingProfiles: [
    {
      name: "GitHub",
      username: "abineshs4579",
      url: "https://github.com/abineshs4579"
    },
    {
      name: "LeetCode",
      username: "ABINESH_4579",
      url: "https://leetcode.com/u/ABINESH_4579/"
    },
    {
      name: "Kattis",
      username: "abinesh-s",
      url: "https://open.kattis.com/users/abinesh-s"
    },
    {
      name: "GeeksforGeeks",
      username: "abinesh8qb1",
      url: "https://www.geeksforgeeks.org/profile/abinesh8qb1"
    },
    {
      name: "CodeChef",
      username: "abinesh_4579",
      url: "https://www.codechef.com/users/abinesh_4579"
    }
  ]
};

export interface ResumeProject {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  problem: string;
  features: string[];
  stack: string[];
  highlights: string[];
  githubUrl: string;
  liveUrl: string | null;
  /** Path under /public to a real screenshot, e.g. "/projects/shopsphere.jpg". null => a placeholder is shown. */
  screenshot: string | null;
  /** What Om personally built (worded from the resume). */
  contribution: string;
}

export const portfolioData = {
  brand: "OM RISHI",
  fullName: "Om Rishi Sharma",
  role: "Full Stack Developer",
  availability: "Open to full-stack & software engineering roles",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  tagline: "MERN Stack · Scalable APIs · Interactive Web",
  contact: {
    phone: "+91-8619510998",
    email: "omrishisharma2@gmail.com",
    linkedinLabel: "linkedin.com/om-rishi-sharma",
    linkedinUrl: "https://www.linkedin.com/in/om-rishi-sharma",
    githubLabel: "github.com/OmRishiSharma",
    githubUrl: "https://github.com/OmRishiSharma",
    location: "Jaipur, India",
  },
  summary:
    "MERN Stack Developer with experience in building scalable full-stack web applications using React, Node.js, Express, and MongoDB. Skilled in RESTful API development, JWT authentication, and database optimization, with a strong foundation in data structures, algorithms, and object-oriented programming.",
  heroPillars: [
    { num: "#01", label: "MERN Stack Apps" },
    { num: "#02", label: "RESTful APIs & JWT" },
    { num: "#03", label: "Real-Time Socket.io" },
    { num: "#04", label: "DSA & Clean Code" },
  ],
  coreStackStrip: [
    "React",
    "Next.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "MySQL",
    "Java",
    "C / C++",
  ],
  education: [
    {
      institution: "Poornima College of Engineering",
      location: "Jaipur, India",
      degree: "Bachelor of Technology",
      period: "Nov. 2022 – Jun. 2026",
    },
    {
      institution: "St Anselms Sr Sec School",
      location: "Alwar, India",
      degree: "Senior Secondary (Class 12)",
      period: "Apr. 2012 – Apr. 2022",
    },
  ],
  experience: [
    {
      role: "MERN Stack Developer",
      company: "REGex Software",
      location: "Jaipur",
      period: "06/2024 – 07/2024",
      bullets: [
        "Developed a full-stack e-commerce website using MongoDB, Express.js, React, and Node.js.",
        "Implemented core features including product listing, shopping cart, and checkout functionality.",
        "Integrated RESTful APIs for seamless front-end and back-end communication.",
        "Improved website performance and user experience through optimized rendering and database queries.",
      ],
    },
  ],
  projects: [
    {
      slug: "shopsphere",
      index: "01",
      title: "ShopSphere",
      subtitle: "Online E-Commerce Web Application",
      category: "FULL STACK COMMERCE · JWT AUTH",
      description:
        "Built a full-stack e-commerce platform with dynamic product listings, shopping cart, and a secure checkout flow.",
      problem:
        "Modern storefronts need responsive product discovery paired with protected user accounts, reliable cart state, and fast database queries.",
      features: [
        "Dynamic product listings with responsive browsing",
        "Interactive shopping cart and secure checkout flow",
        "JWT-based user authentication protecting APIs and user data",
        "Optimized MongoDB queries and UI rendering for fast performance",
      ],
      stack: ["React", "Node.js", "Express.js", "MongoDB", "JWT"],
      highlights: [
        "Protected REST APIs with JWT verification",
        "Fast client rendering & responsive storefront UI",
      ],
      githubUrl: "https://github.com/OmRishiSharma",
      liveUrl: null,
      screenshot: null,
      contribution:
        "Designed and built the whole stack: React storefront, Express REST APIs, MongoDB data layer and JWT auth.",
    },
    {
      slug: "senior-junior-connect",
      index: "02",
      title: "Senior-Junior Connect",
      subtitle: "Student Mentorship & Real-Time Chat Platform",
      category: "MENTORSHIP NETWORK · SOCKET.IO",
      description:
        "Developed a full-stack mentorship platform connecting junior and senior college students with role-based JWT auth and real-time chat.",
      problem:
        "Junior college students need an accessible space to connect with experienced seniors for academic guidance, real-time messaging, and study discussions.",
      features: [
        "Role-based JWT authentication separating Senior and Junior accounts",
        "Real-time one-on-one and group chat powered by Socket.io",
        "Post-based discussion boards for academic discussions and study tips",
        "Protected RESTful APIs and global state via React Context",
      ],
      stack: ["React", "Node.js", "Express.js", "MongoDB", "JWT", "Socket.io"],
      highlights: [
        "Live one-on-one & group Socket.io messaging",
        "Role-scoped dashboards & discussion boards",
      ],
      githubUrl: "https://github.com/OmRishiSharma",
      liveUrl: null,
      screenshot: null,
      contribution:
        "Built the full-stack platform: role-based JWT auth, Socket.io chat, discussion boards and the React Context state layer.",
    },
    {
      slug: "wanderlust",
      index: "03",
      title: "Wanderlust",
      subtitle: "Full-Stack Vacation Rental Web Application",
      category: "RENTAL MARKETPLACE · SERVER-RENDERED",
      description:
        "Built a full-stack vacation rental marketplace for discovering and listing properties with Passport.js auth and Joi validation.",
      problem:
        "Property listing platforms require strict schema validation, session security, and relational cleanup when listings or reviews change.",
      features: [
        "Property discovery and listing workflows across full-stack routes",
        "User authentication and session management with Passport.js and express-session",
        "Mongoose schemas featuring cascade-delete middleware for related reviews",
        "Server-side validation via Joi and centralized error-handling middleware",
        "Dynamic frontend built with EJS templates, Bootstrap, and connect-flash alerts",
      ],
      stack: ["Node.js", "Express.js", "MongoDB", "EJS", "Joi", "Passport.js"],
      highlights: [
        "Mongoose cascade-delete middleware",
        "Centralized Joi validation & error handling",
      ],
      githubUrl: "https://github.com/OmRishiSharma",
      liveUrl: null,
      screenshot: null,
      contribution:
        "Built the server-rendered marketplace end to end: Mongoose schemas, Passport.js auth, Joi validation and EJS views.",
    },
  ] satisfies ResumeProject[],
  process: [
    { step: "01", title: "Discover", detail: "Pin down the problem, the users and the constraints before touching code." },
    { step: "02", title: "Plan", detail: "Model the data, define REST contracts and decide where state lives." },
    { step: "03", title: "Design", detail: "Sketch responsive layouts and the interaction states that matter." },
    { step: "04", title: "Develop", detail: "Ship vertical slices: schema, API, auth guards and UI together." },
    { step: "05", title: "Test", detail: "Exercise endpoints in Postman and walk the UI flows by hand, edge cases first." },
    { step: "06", title: "Optimize", detail: "Tune queries, rendering and on-page SEO once behaviour is correct." },
    { step: "07", title: "Deploy", detail: "Release, then watch for what real use breaks." },
  ],
  capabilities: [
    { title: "Frontend development", detail: "Responsive React and Next.js interfaces with considered motion.", tags: ["React", "Next.js", "HTML", "CSS", "JavaScript"] },
    { title: "Full-stack development", detail: "Whole MERN applications, from schema to screen.", tags: ["MongoDB", "Express.js", "React", "Node.js"] },
    { title: "Backend & API engineering", detail: "RESTful APIs with JWT or Passport.js auth, Joi validation and Socket.io real-time channels.", tags: ["REST", "JWT", "Socket.io", "Passport.js"] },
    { title: "Database management", detail: "Mongoose schemas with cascade rules, SQL and NoSQL modelling, query optimization.", tags: ["MongoDB", "MySQL", "Mongoose"] },
    { title: "Performance & SEO", detail: "Optimized rendering and queries, plus technical and on-page SEO.", tags: ["Rendering", "Queries", "Technical SEO"] },
  ],
  workflowSteps: [
    {
      step: "01",
      title: "Architecture & Data Modeling",
      duration: "Phase 01",
      detail: "Designing Mongoose / SQL schemas, cascade rules, and REST contracts.",
    },
    {
      step: "02",
      title: "Auth & API Engineering",
      duration: "Phase 02",
      detail: "Implementing JWT / Passport.js guards, Joi validation, and Socket.io rooms.",
    },
    {
      step: "03",
      title: "Frontend & State Craft",
      duration: "Phase 03",
      detail: "Building responsive React & Next.js interfaces with smooth motion.",
    },
    {
      step: "04",
      title: "Query & SEO Optimization",
      duration: "Phase 04",
      detail: "Tuning database queries, technical SEO, and fast client rendering.",
    },
  ],
  metrics: [
    {
      eyebrow: "LEETCODE & GEEKSFORGEEKS",
      value: "200+",
      description:
        "Data Structures & Algorithms problems solved, strengthening problem-solving and optimization skills.",
    },
    {
      eyebrow: "FULL-STACK PROJECTS",
      value: "03",
      description:
        "End-to-end production-style web apps built with React, Node.js, Express, MongoDB, and Socket.io.",
    },
    {
      eyebrow: "RTU INTER-COLLEGE FOOTBALL",
      value: "1ST",
      description:
        "Won 1st Prize representing Poornima College of Engineering in the RTU Inter-College Tournament.",
    },
  ],
  skills: [
    {
      category: "Languages",
      items: ["C", "C++", "Java", "HTML", "CSS", "JavaScript"],
    },
    {
      category: "Frameworks & Libraries",
      items: ["React", "Next.js", "Node.js", "Express.js"],
    },
    {
      category: "Databases",
      items: ["MongoDB", "MySQL"],
    },
    {
      category: "Developer Tools",
      items: ["Git", "GitHub", "VS Code", "Postman"],
    },
    {
      category: "Concepts & SEO",
      items: [
        "OOPS",
        "DBMS",
        "REST APIs",
        "JWT Authentication",
        "Technical & On-Page SEO",
        "Keyword Research",
      ],
    },
    {
      category: "Soft Skills",
      items: ["Problem Solving", "Critical Thinking", "Debugging", "Teamwork"],
    },
  ],
  certifications: [
    {
      title: "Data Structures & Algorithms (Java)",
      issuer: "Apna College (Aman Dhattarwal)",
      detail: "Mastered recursion, trees, graphs, and algorithmic problem-solving in Java.",
    },
    {
      title: "Full-Stack Web Development (MERN)",
      issuer: "Apna College",
      detail: "Hands-on full-stack training building real-world web applications.",
    },
  ],
};

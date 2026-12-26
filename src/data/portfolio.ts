/**
 * Profile content. Every fact here comes from the existing portfolio data / résumé.
 * Nothing is invented: if a claim cannot be evidenced it does not belong in this file.
 * Projects live in ./projects.ts.
 */

export const portfolioData = {
  brand: "OM RISHI",
  fullName: "Om Rishi Sharma",
  role: "Software & Digital Solutions Developer",
  coreMessage: "I build digital solutions that move businesses forward.",
  intro:
    "I help businesses turn ideas into modern websites, powerful web applications and practical digital products. From first concept to final launch, I focus on building experiences that are useful, intuitive and reliable.",
  availability: "Available for new projects",
  tagline: "Websites · Web Apps · Custom Software",
  coreStackStrip: ["React", "Next.js", "Node.js", "Express.js", "MongoDB", "MySQL", "Shopify", "Java"],
  metrics: [
    { eyebrow: "LEETCODE & GEEKSFORGEEKS", value: "200+", description: "Data Structures & Algorithms problems solved, strengthening problem-solving and optimization skills." },
    { eyebrow: "PROJECTS", value: "04", description: "Wanderlust, Medical HMS (team project), Moolsorce (concept) and The Tea Trail (client Shopify store)." },
    { eyebrow: "RTU INTER-COLLEGE FOOTBALL", value: "1ST", description: "Won 1st Prize representing Poornima College of Engineering in the RTU Inter-College Tournament." },
  ],
  contact: {
    // The personal phone number is deliberately NOT stored here or shown anywhere on the site.
    email: "omrishisharma2@gmail.com",
    linkedinUrl: "https://www.linkedin.com/in/om-rishi-sharma",
    linkedinLabel: "linkedin.com/in/om-rishi-sharma",
    githubUrl: "https://github.com/OmRishiSharma",
    githubLabel: "github.com/OmRishiSharma",
    location: "Jaipur, India",
  },
  resumeUrl: "/Om-Rishi-Sharma-Resume.pdf",

  nav: [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "services", label: "Services" },
    { id: "work", label: "Work" },
    { id: "experience", label: "Experience" },
    { id: "contact", label: "Contact" },
  ],

  about: {
    paragraphs: [
      "I'm a developer based in Jaipur who enjoys the whole journey of a digital product: understanding the problem, shaping the experience, building it properly and getting it live.",
      "My background is the MERN stack, supported by my B.Tech studies at Poornima College of Engineering and a solid grounding in data structures, algorithms and object-oriented programming. That foundation is why I care about the parts you don't see, such as secure sign-in, sensible data models and fast queries, as much as the parts you do.",
      "I've built a booking marketplace from scratch, a concept website for an export business, and helped launch a Shopify store for a tea brand. Whatever the size of the project, I like to keep communication plain and the scope clear.",
    ],
    approach: [
      { title: "Start with the problem", text: "Before screens or code, I want to understand who it's for and what it needs to do." },
      { title: "Build it properly", text: "Responsive, accessible, secure by default and fast on ordinary phones." },
      { title: "Stay in the conversation", text: "Clear scope, honest updates and a hand-over you can actually use." },
    ],
    interests: ["Secure sign-in and permissions", "Real-time features", "Performance and technical SEO"],
  },

  services: [
    {
      id: "website",
      title: "Website Development",
      tagline: "Modern, responsive websites for businesses, professionals and brands.",
      includes: ["Multi-page responsive design", "Clear structure and content layout", "Contact and inquiry forms", "On-page SEO set-up and fast loading"],
      solves: "A weak or missing online presence, or a site that looks dated and doesn't make it easy to get in touch.",
      bestFor: "Small businesses, exporters, consultants and brands that need a credible home online.",
    },
    {
      id: "ecommerce",
      title: "E-commerce Development",
      tagline: "Online storefronts with a smooth, customer-focused shopping journey.",
      includes: ["Shopify store set-up", "Domain configuration", "Payment-gateway integration coordination", "Custom storefronts with MongoDB, Express, React and Node"],
      solves: "Selling online without wrestling with hosting, domains and payment set-up on your own.",
      bestFor: "Brands and sellers launching an online store or moving beyond marketplaces.",
    },
    {
      id: "webapp",
      title: "Web Application Development",
      tagline: "Interactive web applications, portals and platforms.",
      includes: ["User accounts, roles and permissions", "Search, filtering and booking-style flows", "Real-time features with Socket.io", "APIs and database design"],
      solves: "Ideas that need more than a brochure site: logged-in users, data and real workflows.",
      bestFor: "Founders and teams building a platform, marketplace or customer portal.",
    },
    {
      id: "software",
      title: "Custom Business Software",
      tagline: "Role-based tools and internal systems shaped around the way your business works.",
      includes: ["Role-based access, so each person sees only what they need", "Internal tools to replace spreadsheets and manual processes", "Secure sign-in and access control", "Deployment and configuration"],
      solves: "Manual processes that live in spreadsheets, chats and paper.",
      bestFor: "Organisations with a specific workflow they want to run in one place.",
    },
  ],
  alsoOffered: ["UI/UX design", "SEO and digital optimisation"],

  process: [
    { step: "01", title: "Discover", detail: "Understand the project, audience and requirements." },
    { step: "02", title: "Plan", detail: "Define structure, functionality and technical direction." },
    { step: "03", title: "Design", detail: "Create the user experience and visual direction." },
    { step: "04", title: "Develop", detail: "Build, test and refine the solution." },
    { step: "05", title: "Launch", detail: "Prepare and deliver the finished product." },
  ],

  skills: [
    { category: "Frontend", items: ["HTML", "CSS", "JavaScript", "TypeScript", "Tailwind CSS"] },
    { category: "Frameworks & libraries", items: ["React", "Next.js", "Express.js", "Three.js", "GSAP", "Motion"] },
    { category: "Backend", items: ["Node.js", "REST APIs", "JWT authentication", "Passport.js", "Socket.io"] },
    { category: "Databases", items: ["MongoDB", "Mongoose", "MySQL"] },
    { category: "Tools & platforms", items: ["Git", "GitHub", "VS Code", "Postman", "Vercel", "Shopify"] },
    { category: "Languages & foundations", items: ["Java", "C", "C++", "Data structures & algorithms", "OOP", "DBMS", "Technical SEO"] },
  ],

  experience: [
    {
      role: "MERN Stack Developer",
      company: "REGex Software",
      location: "Jaipur",
      period: "Jun 2024 – Jul 2024",
      bullets: [
        "Developed a full-stack e-commerce website using MongoDB, Express.js, React and Node.js.",
        "Implemented product listing, shopping cart and checkout functionality.",
        "Integrated RESTful APIs for front-end and back-end communication.",
        "Improved performance and user experience through optimized rendering and database queries.",
      ],
    },
  ],
  education: [
    { institution: "Poornima College of Engineering", location: "Jaipur", degree: "Bachelor of Technology", period: "Nov 2022 – Jun 2026" },
    { institution: "St Anselms Sr Sec School", location: "Alwar", degree: "Senior Secondary (Class 12)", period: "Apr 2012 – Apr 2022" },
  ],
  certifications: [
    { title: "Data Structures & Algorithms (Java)", issuer: "Apna College" },
    { title: "Full-Stack Web Development (MERN)", issuer: "Apna College" },
  ],
  highlights: [
    "200+ data structures & algorithms problems solved (LeetCode and GeeksforGeeks, per résumé)",
    "1st prize, RTU Inter-College football tournament, representing Poornima College of Engineering",
  ],
} as const;

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  /** Only add entries with the person's written permission. */
  project?: string;
}

/**
 * Genuine client feedback goes here. While this array is empty the Testimonials section is not rendered at all.
 * Example shape: { quote: "…", name: "…", role: "Founder, …", project: "The Tea Trail" }
 */
export const testimonials: Testimonial[] = [];

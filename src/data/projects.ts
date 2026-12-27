/**
 * Project and case-study content. Only evidence-backed statements are used:
 * READMEs, live pages and commit history that were reviewed, plus what the owner confirmed.
 */

export type ProjectKind = "Personal project" | "Team project" | "Client project" | "Concept project";

export interface Shot {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface CaseStudy {
  overview: string;
  problem: string;
  objectives: string[];
  solution: string;
  contribution: string;
  features: string[];
  challenges: { title: string; text: string }[];
  note?: string;
}

export interface Project {
  slug: string;
  index: string;
  name: string;
  kind: ProjectKind;
  category: string;
  year?: string;
  summary: string;
  /** What Om actually did, stated precisely. */
  contribution: string;
  tech: string[];
  cover: Shot;
  gallery: Shot[];
  liveUrl: string | null;
  liveLabel: string;
  repoUrl: string | null;
  /** Shown near links when something needs context (e.g. concept, sign-in only). */
  linkNote?: string;
  caseStudy: CaseStudy | null;
}

export const projects: Project[] = [
  {
    slug: "wanderlust",
    index: "01",
    name: "Wanderlust",
    kind: "Personal project",
    category: "Full-stack web application",
    summary:
      "A stay-booking marketplace where guests search, filter and book listings on a map, and hosts manage their own properties.",
    contribution: "Designed and built end to end: server, database, authentication, interface and deployment.",
    tech: ["Node.js", "Express", "MongoDB", "EJS", "Passport", "Leaflet", "Cloudinary"],
    cover: { src: "/projects/wanderlust-home.jpg", alt: "Wanderlust home page with search and category filters", width: 1600, height: 1000 },
    gallery: [
      { src: "/projects/wanderlust-explore.jpg", alt: "Wanderlust explore page listing stays", width: 1600, height: 1000 },
      { src: "/projects/wanderlust-mobile.jpg", alt: "Wanderlust on a mobile screen", width: 600, height: 1200 },
    ],
    liveUrl: "https://wanderlust-ashy-five.vercel.app/",
    liveLabel: "Visit live site",
    repoUrl: "https://github.com/OmRishiSharma/wanderlust",
    linkNote: "Listings shown on the live site are seeded demo data.",
    caseStudy: {
      overview:
        "Wanderlust is a full-stack accommodation marketplace. Guests can discover stays, view them on a map, save favourites, write reviews and make bookings. Hosts and admins manage listings behind role-based permissions.",
      problem:
        "Booking platforms look simple but hide real engineering: who may edit what, how to stop double bookings, how to keep forms and uploads safe, and how to keep search fast and shareable. I wanted to build that whole loop properly rather than a front-end mock-up.",
      objectives: [
        "Let guests find a stay quickly with search, filters, sorting and pagination.",
        "Prevent overlapping bookings and show live availability and price.",
        "Keep accounts, uploads and forms secure by default.",
        "Work well on phones, in light and dark themes, and with reduced motion.",
      ],
      solution:
        "A server-rendered Express application with MongoDB models for users, listings, reviews and bookings. Passport handles sign-in and sessions are stored in MongoDB. Images go to Cloudinary, locations render on Leaflet maps with OpenStreetMap, and a strict content-security policy, CSRF tokens and rate limiting protect the app.",
      contribution:
        "I built the application myself: data models, routes, authentication and ownership rules, validation, image upload, booking logic, map integration, interface and deployment configuration.",
      features: [
        "Accounts with user and admin roles and ownership-based permissions",
        "Search, filter, sort and paginate (12 per page) with shareable URLs",
        "Image upload with size and type validation",
        "Interactive maps with Leaflet and OpenStreetMap",
        "Ratings and reviews, limited to one per guest per listing",
        "Favourites updated without a page reload",
        "Bookings with date picker, live availability, price and overlap protection, plus a Your Trips page and cancellation",
        "Light and dark themes, view transitions and reduced-motion support",
      ],
      challenges: [
        { title: "Overlapping bookings", text: "Availability is checked on the server against existing bookings so two guests cannot reserve the same dates, regardless of what the browser shows." },
        { title: "Security without friction", text: "Helmet with a strict CSP, CSRF tokens, Joi validation and rate limiting were added from the start so protection did not become an afterthought." },
        { title: "Shareable search", text: "Filters and pagination live in the URL, so any result set can be bookmarked or sent to someone." },
      ],
      note: "The numbers on the live demo (listings, users) come from a seed script of 29 demo stays and are not real usage figures.",
    },
  },
  {
    slug: "medical-hms",
    index: "02",
    name: "Medical HMS",
    kind: "Team project",
    category: "Hospital management software",
    summary:
      "A multi-tenant hospital management system with separate portals for administrators, reception, doctors, lab, pharmacy, billing and patients.",
    contribution:
      "Contributed to deployment and configuration (Render and Vercel, subdomain routing, CORS) and to role-based login and redirect fixes.",
    tech: ["React", "Vite", "Redux Toolkit", "Node.js", "Express", "MongoDB", "Socket.io"],
    cover: { src: "/projects/hms-signin.jpg", alt: "Medical HMS administrator sign-in screen", width: 1600, height: 1000 },
    gallery: [{ src: "/projects/hms-signin-mobile.jpg", alt: "Medical HMS sign-in on mobile", width: 600, height: 1200 }],
    liveUrl: "https://boonkies.com/",
    liveLabel: "Visit deployment",
    repoUrl: null,
    linkNote:
      "The public page is the administrator sign-in only; the portals sit behind authentication. I contributed to this system and do not own the deployment.",
    caseStudy: {
      overview:
        "A hospital management platform built for multiple hospitals on one codebase. Each hospital is served from its own hostname or subdomain with its own branding, and each person only sees the portal that matches their role.",
      problem:
        "Hospitals run on many departments that each need different screens and permissions, and a software provider needs to serve several hospitals without mixing their data.",
      objectives: [
        "Separate tenants by hostname with isolated data.",
        "Give every role its own portal with role-based access control.",
        "Support real-time updates between departments.",
        "Make the system deployable in cloud and on-premise set-ups.",
      ],
      solution:
        "The platform uses a React and Vite front end with Redux Toolkit, a Node and Express API, MongoDB with tenant-scoped data, JWT authentication and Socket.io for live updates. Nine role portals cover central admin, hospital admin, reception, doctors, lab, pharmacy, billing, accounts and patients.",
      contribution:
        "This was a team project and I was one contributor. My part, from the commit history, was deployment and configuration: a Render blueprint, base-domain and CORS handling, Vercel subdomain routing with the socket endpoint, and fixes to login redirects and role-based access. I did not build the system alone and I do not operate the live deployment.",
      features: [
        "Multi-tenant, white-label by hostname or subdomain",
        "Role-based access control across nine portals",
        "Real-time updates with Socket.io",
        "PDF generation, billing and pharmacy workflows",
        "JWT authentication",
      ],
      challenges: [
        { title: "Tenant-aware routing", text: "Requests had to resolve to the right hospital from the hostname, which touched CORS, cookies and the front-end build configuration." },
        { title: "Login redirects by role", text: "Each role lands in a different portal after sign-in, so redirect logic and access rules had to agree to avoid dead-ends and leaks." },
      ],
      note: "Feature descriptions come from the project's README. Screenshots are limited to the public sign-in page because everything else needs credentials.",
    },
  },
  {
    slug: "moolsorce",
    index: "03",
    name: "Moolsorce",
    kind: "Concept project",
    category: "Export-business website concept",
    summary:
      "A concept website for an agri-export business: a 3D globe hero, product catalogue, a seven-step export process and an inquiry form.",
    contribution: "Designed and built the concept site by hand in HTML, CSS and JavaScript.",
    tech: ["HTML", "CSS", "JavaScript", "Three.js", "GSAP"],
    cover: { src: "/projects/moolsorce-hero.jpg", alt: "Moolsorce concept hero with a 3D globe", width: 1600, height: 1000 },
    gallery: [
      { src: "/projects/moolsorce-products.jpg", alt: "Moolsorce product catalogue section", width: 1600, height: 1000 },
      { src: "/projects/moolsorce-inquiry.jpg", alt: "Moolsorce inquiry form section", width: 1600, height: 1000 },
      { src: "/projects/moolsorce-mobile.jpg", alt: "Moolsorce on mobile", width: 600, height: 1200 },
    ],
    liveUrl: "https://moolsrorce.vercel.app/",
    liveLabel: "View concept",
    repoUrl: "https://github.com/OmRishiSharma/moolsrorce",
    linkNote: "Concept only. Company name and contact details on the page are placeholders, not a real business.",
    caseStudy: {
      overview:
        "Moolsorce is a self-initiated concept that explores how an export company could present itself online: credible, global in feel, and easy to enquire with.",
      problem:
        "Many small exporters rely on marketplaces or plain brochure pages. Buyers abroad need quick confidence: what is sold, how the process works and how to start a conversation.",
      objectives: [
        "Communicate reach and trust at first glance.",
        "Explain the export process clearly in seven steps.",
        "Make a buyer inquiry quick and structured.",
        "Stay light and accessible despite 3D visuals.",
      ],
      solution:
        "A hand-written static site. A Three.js globe loads lazily and pauses when off-screen, GSAP scroll animations switch off for reduced-motion users, and the inquiry form collects company, country, product and quantity. With no endpoint configured it falls back to opening the visitor's email app instead of pretending to submit.",
      contribution: "Everything: concept, copy placeholders, layout, animation, accessibility work and deployment.",
      features: [
        "Lazy-loaded WebGL globe, paused off-screen",
        "Seven-step export process section and product list",
        "Structured buyer inquiry form with honeypot and honest fallback",
        "Skip link, landmarks and ARIA, Open Graph and structured data",
      ],
      challenges: [
        { title: "3D without the weight", text: "The globe is loaded only when needed and stops rendering when it leaves the viewport to protect performance." },
        { title: "Honest forms", text: "Without a back end the form says so and hands the message to the visitor's mail app instead of showing a fake success message." },
      ],
      note: "This is a concept. It does not represent a real company; placeholder contact details on the live page are not real.",
    },
  },
  {
    slug: "the-tea-trail",
    index: "04",
    name: "The Tea Trail",
    kind: "Client project",
    category: "Shopify store for a tea brand",
    summary:
      "An online store selling Kangra Valley loose-leaf teas, built on Shopify for a client brand.",
    contribution: "Shopify store set-up, domain configuration and coordination of the payment-gateway integration.",
    tech: ["Shopify", "Domain & DNS", "Payment integration"],
    cover: { src: "/projects/teatrail-home.jpg", alt: "The Tea Trail storefront home page", width: 1600, height: 1000 },
    gallery: [{ src: "/projects/teatrail-mobile.jpg", alt: "The Tea Trail on mobile", width: 600, height: 1200 }],
    liveUrl: "https://theteatrail.in/",
    liveLabel: "Visit store",
    repoUrl: null,
    linkNote: "Client project. Design, products and branding belong to the client; my part was set-up and launch work.",
    caseStudy: {
      overview:
        "The Tea Trail is an online store for a Kangra Valley loose-leaf tea brand. I worked on the Shopify set-up, connecting the store to its own domain and coordinating the payment-gateway integration for the client.",
      problem:
        "A small tea brand needed to sell online under its own web address, with a storefront it could manage itself and a way for customers to pay online.",
      objectives: [
        "Get the store running on Shopify with the client's products.",
        "Serve the store from the brand's own domain rather than a default Shopify address.",
        "Have online payments working so customers can complete an order.",
      ],
      solution:
        "The store runs on Shopify, so the client can manage products and orders without touching code. I set up the store, pointed the custom domain at it and worked with the client and the payment provider to get the gateway connected.",
      contribution:
        "Shopify store set-up, domain configuration and coordination of the payment-gateway integration. Branding, product range, photography and ownership of the store belong to the client.",
      features: [
        "Shopify storefront for loose-leaf teas",
        "Custom domain connected to the store",
        "Online payment gateway connected for checkout",
        "Store content and products managed by the client in Shopify",
      ],
      challenges: [
        { title: "Custom domain", text: "Moving a store from its default Shopify address to the brand's own domain means getting the DNS records right so the store resolves reliably and securely." },
        { title: "Payments with a third party", text: "The gateway is set up with the payment provider and the client's business details, so the work involved coordinating between the client and the provider." },
      ],
      note: "This is a client project. The store, brand and content belong to the client, and I make no claims about its sales or traffic.",
    },
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const caseStudyProjects = projects.filter((p) => p.caseStudy);

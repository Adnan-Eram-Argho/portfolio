import type { Text } from "./lang";

export const GITHUB_URL = "https://github.com/Adnan-Eram-Argho";
export const EMAIL = "arghoadnaneram@gmail.com";


/**
 * Web3Forms access key: contact form-এর মেসেজ inbox-এ পাঠায়।
 * https://web3forms.com থেকে নিন। এটা public key, কোডে থাকলে সমস্যা নেই।
 * খালি থাকলে form visitor-এর নিজের mail app খুলে দেয়।
 */
export const WEB3FORMS_KEY = "00ce3eb0-0988-4d2e-a462-053e49b59f80";

export const RESUME_URL =
  "https://drive.google.com/file/d/12a9suNcpVx4yaeUQa86M4ob-FoJam4lE/view";
export const LINKEDIN_URL = "https://www.linkedin.com/in/md-adnan-eram-argho";
export const FACEBOOK_URL = "https://www.facebook.com/adnaneramargho";

export const navLinks = [
  { label: { en: "Projects", bn: "কাজ" }, href: "#projects" },
  { label: { en: "About", bn: "পরিচয়" }, href: "#about" },
  { label: { en: "Skills", bn: "দক্ষতা" }, href: "#skills" },
  { label: { en: "Journey", bn: "যাত্রা" }, href: "#journey" },
] as const;

export const stats = [
  { value: { en: "~3,000", bn: "~৩,০০০" }, label: { en: "monthly visitors, SAU Study Platform", bn: "মাসিক visitor, SAU Study Platform" } },
  { value: { en: "162", bn: "১৬২" }, label: { en: "courses across 3 faculties", bn: "কোর্স, ৩টি ফ্যাকাল্টি জুড়ে" } },
  { value: { en: "94.06%", bn: "৯৪.০৬%" }, label: { en: "accuracy, rice disease model", bn: "accuracy, ধানের রোগ চেনার মডেল" } },
  { value: { en: "63+", bn: "৬৩+" }, label: { en: "GitHub repositories", bn: "GitHub repository" } },
] as const;

export const techStack = [
  {
    title: "Frontend",
    items: ["React", "Next.js", "JavaScript", "TypeScript", "Tailwind CSS", "shadcn/ui", "Bootstrap", "HTML5", "CSS3", "Figma"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express.js", "MongoDB", "PostgreSQL", "Firebase", "Supabase", "Socket.io", "Python", "Flask", "C"],
  },
  {
    title: "Tools & DevOps",
    items: ["Git", "GitHub", "VS Code", "Postman", "Vercel", "Netlify"],
  },
  {
    title: "Data & AI",
    items: ["Python", "NumPy", "Pandas", "Statistics", "Streamlit", "ONNX Runtime", "Groq / LLM APIs"],
  },
] as const;

/** Files in public/ need the GitHub Pages sub-path in front. */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;

export type Project = {
  category: Text;
  title: string;
  description: Text;
  tags: string[];
  /** Leave out when the repository is private. */
  codeUrl?: string;
  liveUrl?: string;
  image: string;
};

export const projects: Project[] = [
  {
    category: { en: "AI + Agriculture", bn: "AI + কৃষি" },
    title: "Rice Disease Detection PWA",
    description: {
      en: "An offline-first PWA for Bangladeshi farmers. An EfficientNet-B0 + CBAM model (94.06% accuracy) spots rice diseases (Blast, Brown Spot, Leaf Scald) from a leaf photo. It has image quality validation, contrast stretching and TTA, a Bangla and English UI, and runs 100% offline after the first load.",
      bn: "বাংলাদেশি farmers-দের জন্য offline-first PWA — EfficientNet-B0 + CBAM মডেল (৯৪.০৬% accuracy) leaf ছবি থেকে rice disease (Blast, Brown Spot, Leaf Scald) ধরে। Image quality validation, contrast stretching, TTA — সব আছে; বাংলা/English দুই ভাষায় UI, একবার লোডের পর ১০০% offline চলে।",
    },
    tags: ["React", "Vite", "ONNX Runtime", "Tailwind", "PWA"],
    liveUrl: "https://rice-ai-app.vercel.app",
    image: asset("/images/work/rice.webp"),
  },
  {
    category: { en: "Board Game", bn: "বোর্ড গেম" },
    title: "Arghor Monopoly",
    description: {
      en: "Real-time multiplayer Monopoly with a Bangladesh theme: a BDT economy, local Luck and Public Fund cards, live game state over Socket.io, and a mobile-first React + Vite board. Play with friends in live rooms.",
      bn: "বাংলাদেশ-themed real-time multiplayer Monopoly — BDT economy, দেশি Luck আর Public Fund cards, Socket.io live game state, mobile-first React + Vite board UI। বন্ধুদের সাথে লাইভ রুমে খেলা যায়।",
    },
    tags: ["React", "TypeScript", "Socket.io", "Node.js", "Tailwind"],
    liveUrl: "https://arghor-monopoly.vercel.app",
    codeUrl: "https://github.com/Adnan-Eram-Argho/Arghor-monopoly",
    image: asset("/images/work/monopoly.webp"),
  },
  {
    category: "SAU Study Hub",
    title: "SAU Study Platform",
    description: {
      en: "A question bank and AI tutor for Sher-e-Bangla Agricultural University: 162 courses across 3 faculties and ~3,000 visitors a month. Multi-image upload (auto WebP), a study materials library, a faculty-aware Groq (Llama 3.3 70B) tutor, an admin dashboard, rate limiting and prompt-injection protection.",
      bn: "Sher-e-Bangla Agricultural University-র question bank + AI tutor — ৩টি ফ্যাকাল্টির ১৬২ কোর্স, মাসে ~৩,০০০ visitors। Multi-image upload (auto WebP), study materials library, faculty-aware Groq (Llama 3.3 70B) tutor, admin dashboard, rate limiting ও prompt-injection protection।",
    },
    tags: ["React", "TypeScript", "Supabase", "Express", "Groq AI", "Tailwind"],
    liveUrl: "https://question-bank-app-five.vercel.app",
    codeUrl: "https://github.com/Adnan-Eram-Argho/question-bank-app",
    image: asset("/images/work/sau-study.webp"),
  },
  {
    category: { en: "Blog", bn: "ব্লগ" },
    title: "SAU EconHub",
    description: {
      en: "An academic blog and knowledge hub for Agricultural Economics students: TipTap rich editor, KaTeX math rendering, AI summaries and Bangla translation, full-text search, role-based access, and thorough SEO (JSON-LD, sitemap, Search Console verified).",
      bn: "Agricultural Economics students-দের academic blog ও knowledge hub — TipTap rich editor, KaTeX math rendering, AI summary + বাংলা translation, full-text search, role-based access, আর heavy SEO (JSON-LD, sitemap, Search Console verified)।",
    },
    tags: ["Next.js 16", "TypeScript", "Supabase", "Tailwind 4", "Groq AI"],
    liveUrl: "https://sau-blogs.vercel.app/",
    codeUrl: "https://github.com/Adnan-Eram-Argho/sau-blog",
    image: asset("/images/work/econhub.webp"),
  },
  {
    category: { en: "Study Notes", bn: "পড়ার নোট" },
    title: "Data Science Study Reference",
    description: {
      en: "A multi-topic interactive study site built from my own notebooks: Python core (OOP, decorators, threading), NumPy, Pandas, Flask, Streamlit and Statistics. Dark theme, sidebar navigation, and every example verified by running the code.",
      bn: "নিজের notebook থেকে বানানো multi-topic interactive study site — Python core (OOP, decorators, threading), NumPy, Pandas, Flask, Streamlit, Statistics। Dark-themed, sidebar-navigated — প্রতিটা example কোড চালিয়ে verify করা।",
    },
    tags: ["Python", "NumPy", "Pandas", "Flask", "Streamlit"],
    liveUrl: "https://adnan-eram-argho.github.io/My-Data_science_journey/index.html",
    codeUrl: "https://github.com/Adnan-Eram-Argho/My-Data_science_journey",
    image: asset("/images/work/data-science.webp"),
  },
  {
    category: { en: "Alumni Network", bn: "অ্যালামনাই নেটওয়ার্ক" },
    title: "SAU Alumni",
    description: {
      en: "An alumni network platform for Sher-e-Bangla Agricultural University graduates, security-hardened and built on a completely zero-cost stack.",
      bn: "Sher-e-Bangla Agricultural University graduates-দের জন্য alumni network platform — security-hardened, সম্পূর্ণ zero-cost stack-এ বানানো।",
    },
    tags: ["Next.js", "Supabase", "Vercel"],
    liveUrl: "https://sau-alumni.vercel.app/",
    codeUrl: "https://github.com/Adnan-Eram-Argho/sau-alumni",
    image: asset("/images/work/alumni.webp"),
  },
];

/** Anchor id of a project, taken from its image name: /images/work/rice.webp → rice */
export const projectId = (p: Project) => p.image.split("/").pop()!.replace(".webp", "");

/** "Tailwind 4", "Tailwind CSS" → "tailwind", so skills and project tags can be matched. */
const normalize = (s: string) =>
  s.toLowerCase().replace(/\.js|\s(css|ai|\d+)\b|\s?\/.*$/g, "").trim();

export const projectsUsing = (skill: string) =>
  projects.filter((p) => p.tags.some((t) => normalize(t) === normalize(skill)));

export const journey = [
  {
    year: { en: "2020", bn: "২০২০" },
    title: { en: "The Spark", bn: "শুরুর কৌতূহল" },
    description: {
      en: "It started with curiosity. I learned HTML, CSS and JavaScript from free online resources and built my first simple web pages.",
      bn: "কৌতূহল থেকে শুরু — free online resources থেকে HTML, CSS, JavaScript শিখে প্রথম simple web pages বানাই।",
    },
  },
  {
    year: { en: "2021", bn: "২০২১" },
    title: { en: "First Projects", bn: "প্রথম প্রজেক্ট" },
    description: {
      en: "I earned freeCodeCamp certificates in Responsive Web Design and JavaScript, finished Udemy courses, then dived into React and Node.js and built my first real projects.",
      bn: "freeCodeCamp-এ Responsive Web Design ও JavaScript certificates, Udemy courses শেষ করি — React আর Node.js-এ ডুব দিয়ে প্রথম real projects বানাই।",
    },
  },
  {
    year: { en: "2022", bn: "২০২২" },
    title: { en: "Mastering the MERN Stack", bn: "MERN Stack-এ দক্ষতা" },
    description: {
      en: "I went deeper into MongoDB, Express, React and Node.js, building full-stack applications with authentication, real-time features and complex data management.",
      bn: "MongoDB, Express, React, Node.js-এ depth বাড়াই — authentication, real-time features আর complex data management সহ full-stack applications বানাই।",
    },
  },
  {
    year: { en: "2023", bn: "২০২৩" },
    title: { en: "Going Deeper", bn: "আরও গভীরে" },
    description: {
      en: "I expanded into TypeScript, Python and modern deployment tools, focusing on code quality, performance and making things people can actually use.",
      bn: "TypeScript, Python আর modern deployment tools-এ expand করি — code quality, performance আর \"people actually use করতে পারবে\" এমন জিনিস বানানোর দিকে ফোকাস।",
    },
  },
  {
    year: { en: "2024 to now", bn: "২০২৪ থেকে এখন" },
    title: { en: "Agriculture Meets AI", bn: "কৃষির সাথে AI" },
    description: {
      en: "I started Agricultural Economics at SAU. I shipped SAU Study Platform and EconHub, then trained a rice disease detection model and deployed it as an offline PWA, on my way towards Data Science and Agricultural AI research.",
      bn: "SAU-তে Agricultural Economics শুরু করি। SAU Study Platform ও EconHub শিপ করি, rice disease detection মডেল train করে offline PWA হিসেবে deploy করি — Data Science ও Agricultural AI research-এর পথে।",
    },
  },
] as const;

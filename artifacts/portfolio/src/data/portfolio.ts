export const resumeUrl = "/Rudranil_resume.pdf";
export const email = "rudranilkesh6@gmail.com";
export const socials = [
  { label: "GitHub", href: "https://github.com/Rudranilkesh" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/rudranilkesh6/" },
  { label: "LeetCode", href: "https://leetcode.com/u/rudranilkesh/" },
  { label: "X", href: "https://x.com/kesh_rudranil" },
] as const;
export const projects = [
  {
    id: "agentra",
    number: "01",
    title: "Agentra",
    category: "AI automation",
    kind: "Full-stack · Multi-agent automation",
    tech: ["React", "Node.js", "MongoDB", "OpenRouter", "Stagehand"],
    description:
      "Give an AI agent a research task in plain English. Follow the pages it visits, check the sources behind its answer and download the results as a report.",
    features: [
      "Create agents from templates and choose their tools.",
      "Monitor each step, cancel a task or retry a failed run.",
      "Export reports as CSV, JSON or plain text.",
    ],
    focus: "Browser automation and research with traceable sources",
    note: "I built the React dashboard and the Node.js API. The agent uses OpenRouter to plan a task, then drives a Browserbase session with Stagehand. The dashboard shows each tool call alongside the result.",
    github: "https://github.com/Rudranilkesh/multiagent-task",
    live: "https://agentra-rosy.vercel.app/",
    preview: "agentra",
    image: "agentra-home.webp",
  },
  {
    id: "socialsync-ai",
    number: "02",
    title: "SocialSync AI",
    category: "Web apps",
    kind: "Full-stack · AI & social publishing",
    tech: ["React", "TypeScript", "Express", "MongoDB", "Gemini"],
    description:
      "Take a post from idea to publication in one workspace. Generate a caption and visual, choose connected accounts, and track the scheduled post through publishing.",
    features: [
      "AI captions and visuals",
      "Multi-account scheduling",
      "Publishing status and history",
    ],
    focus: "AI-assisted creation and scheduled publishing",
    note: "The application combines a React dashboard and Express API with Clerk authentication, MongoDB, Gemini, Pollinations, and Zernio.",
    github: "https://github.com/Rudranilkesh/Ai-Powered-Social-Media-Manager",
    live: "https://ai-powered-social-media-manager.vercel.app/",
    preview: "social",
    image: "socialsync-ai.jpg",
  },
  {
    id: "url-shortener",
    number: "03",
    title: "URL Shortener",
    category: "Web apps",
    kind: "Full-stack · Link utility",
    tech: ["JavaScript", "Node.js"],
    description:
      "Turn a long URL into a short link you can share. The web interface handles link creation, and the Node.js backend resolves the short link to its destination.",
    features: [
      "Account sign-in",
      "Short link creation",
      "Destination redirects",
    ],
    focus: "Link creation and redirects",
    note: "The repository separates the frontend for creating links from the backend that handles shortening and redirects.",
    github: "https://github.com/Rudranilkesh/URL_SHORTNER",
    live: "https://url-shortner-46zy.onrender.com",
    preview: "links",
    image: "url-shortener.jpg",
  },
] as const;
export type Project = (typeof projects)[number];

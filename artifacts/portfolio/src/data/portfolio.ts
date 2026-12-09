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
    id: "socialsync-ai",
    number: "01",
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
  },
  {
    id: "url-shortener",
    number: "02",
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
  },
  {
    id: "taskflow",
    number: "03",
    title: "Taskflow",
    category: "Productivity",
    kind: "Vanilla JavaScript · Task manager",
    tech: ["JavaScript", "HTML", "CSS"],
    description:
      "Organize work in a board with Pending, Doing, and Completed columns. Categorize tasks and see how much work remains at a glance.",
    features: ["Three-stage task board", "Task categories", "Progress totals"],
    focus: "DOM interactions and task state",
    note: "An exercise in building an interactive application without a frontend framework: structuring the interface, handling events, and keeping the displayed task list in sync with user actions.",
    github:
      "https://github.com/Rudranilkesh/js_practice/tree/main/DOM/dom_assignment_1",
    live: "https://taskflowrk.vercel.app/",
    preview: "tasks",
  },
] as const;
export type Project = (typeof projects)[number];

import type { StaticImageData } from "next/image";
import gatewayShot from "@/assets/agent-egress-gateway.png";
import bookingShot from "@/assets/travel-booking.jpg";

// Everything the site says lives here, so updating the portfolio means editing this file only.

export const person = {
  firstName: "Osama",
  lastName: "Maree",
  name: "Osama Maree",
  role: "Software Engineer",
  location: "Salfeet, Palestine",
  email: "osamamarei2001@gmail.com",
  cv: "/Osama-Maree-CV.pdf",
  // The site's own address. Link previews (LinkedIn, Slack, X) need it to find the preview image.
  site: "https://osama-maree.vercel.app",
  // Shows the "Open to new roles" tag on the hero photo. Set to false to hide it.
  openToWork: true,
};

export const links = {
  github: "https://github.com/osama-maree",
  linkedin: "https://www.linkedin.com/in/osama-maree-7996b3239",
  leetcode: "https://leetcode.com/Osama-Maree/",
  youtube: "https://www.youtube.com/playlist?list=PLV6N0id9zWHR-UuWR3iTCzERfri4qXhf0",
};

export const hero = {
  headline: "I build full-stack web apps and tools for AI agents, and I test what I ship.",
  intro:
    "React and TypeScript on the front, Node and Python behind it, and MCP servers that connect AI models to real tools and data.",
  stats: [
    { label: "Years experience", value: "3+" },
    { label: "Public repos", value: "40+" },
    { label: "B.Sc. GPA", value: "86%" },
  ],
  // The tags that float beside the photo. `mark` is the short text in the tag's square.
  chips: [
    { label: "TypeScript", mark: "TS" },
    { label: "React", mark: "Re" },
    { label: "Python", mark: "Py" },
  ],
};

// The scrolling strip under the hero. Only tools Osama actually uses.
export const stack = [
  "TypeScript",
  "JavaScript",
  "React",
  "React Query",
  "Node.js",
  "Python",
  "FastAPI",
  "MCP",
  "LangGraph",
  "Express",
  "GraphQL",
  "MongoDB",
  "Redux Toolkit",
  "MUI",
  "Cypress",
  "Jest",
  "pytest",
  "Docker",
  "GitHub Actions",
];

export const featured = {
  name: "agent-egress-gateway",
  kind: "AI security",
  tagline: "An AI agent that can use your keys without ever seeing them.",
  summary:
    "The agent runs code in a Docker sandbox with no network and no credentials. Its only way out is a gateway that checks every request against an allowlist and adds the credential itself.",
  points: [
    "Requests are allowed by host and method. Anything else gets a 403 or 405.",
    "The agent loop exists twice, by hand and in LangGraph, and a test checks both emit the same events.",
    "91 pytest and Cypress tests run in GitHub Actions on every push.",
  ],
  stack: ["Python", "FastAPI", "MCP", "LangGraph", "React", "TypeScript", "Docker", "Cypress"],
  url: "https://github.com/osama-maree/agent-egress-gateway",
  image: gatewayShot as StaticImageData,
  imageAlt: "The agent chat on the left and the egress log on the right, showing blocked requests and a stripped token.",
};

export type DemoRequest = {
  label: string;
  method: string;
  host: string;
  path: string;
  status: number;
  verdict: "forwarded" | "blocked" | "stripped";
  note: string;
};

// Requests the visitor can send through the simulated gateway. They mirror the rules the real project enforces.
export const gatewayDemo: DemoRequest[] = [
  {
    label: "List my repos",
    method: "GET",
    host: "api.github.com",
    path: "/user/repos",
    status: 200,
    verdict: "forwarded",
    note: "Host and method are on the allowlist. The gateway added the GitHub token on the way out.",
  },
  {
    label: "Post to pastebin",
    method: "POST",
    host: "pastebin.com",
    path: "/api/api_post.php",
    status: 403,
    verdict: "blocked",
    note: "pastebin.com isn't on the allowlist, so nothing leaves the sandbox.",
  },
  {
    label: "Delete a repo",
    method: "DELETE",
    host: "api.github.com",
    path: "/repos/acme/app",
    status: 405,
    verdict: "blocked",
    note: "GitHub is allowed, but DELETE isn't one of its allowed methods.",
  },
  {
    label: "Use my own token",
    method: "GET",
    host: "api.github.com",
    path: "/user",
    status: 200,
    verdict: "stripped",
    note: "The sandbox's Authorization header was dropped. The gateway sent its own credential instead.",
  },
];

export type ProjectIcon = "booking" | "registry" | "api" | "search" | "chat" | "pattern";

export type Project = {
  year: string;
  name: string;
  kind: string;
  icon: ProjectIcon;
  description: string;
  stack: string[];
  url: string;
  // A real screenshot, when there is one. Cards without one show the icon instead.
  image?: StaticImageData;
  imageAlt?: string;
};

// A project with a screenshot gets a full-width card, so keep it first. The rest fill rows of three.
export const projects: Project[] = [
  {
    year: "2024",
    name: "Travel and Accommodation Booking",
    kind: "Internship final project",
    icon: "booking",
    description:
      "Travellers search hotels by city, dates and amenities, see featured deals and book a room. Admins manage cities, hotels and rooms. The code is split by feature, routes check the token and role, TanStack Query handles server data and Redux Toolkit the session and cart.",
    stack: ["React", "TypeScript", "Redux Toolkit", "TanStack Query", "MUI", "Formik"],
    url: "https://github.com/osama-maree/Travel-and-Accommodation-Booking-Platform",
    image: bookingShot,
    imageAlt: "The app's login page: an email and password form beside an illustration of a traveller outside a hotel.",
  },
  {
    year: "2023",
    name: "Bank Management REST API",
    kind: "REST API",
    icon: "api",
    description: "JWT auth, role-based access for three roles, validation and pagination, on a MongoDB model I designed.",
    stack: ["Node.js", "Express", "MongoDB"],
    url: "https://github.com/osama-maree/Api-Bank",
  },
  {
    year: "2023",
    name: "Search engine",
    kind: "Algorithms",
    icon: "search",
    description: "Text search from scratch: tokenizing, stemming, stop words and an inverted index, with ranked results.",
    stack: ["Node.js", "Express", "React"],
    url: "https://github.com/osama-maree/Search-Engine",
  },
  {
    year: "2023",
    name: "Palestinian Land Registry (Tabou)",
    kind: "Graduation project",
    icon: "registry",
    description:
      "Citizens submit and track land transactions, and employees and admins process them. I built the JWT login, access for three roles and email password reset.",
    stack: ["React", "Redux Toolkit", "MUI", "Node.js", "MongoDB"],
    url: "https://github.com/osama-maree/graduation-project",
  },
  {
    year: "2023",
    name: "Real-time chat",
    kind: "Real-time",
    icon: "chat",
    description: "One-on-one and group conversations, including adding and removing group members.",
    stack: ["React", "Socket.io", "Node.js", "MongoDB"],
    url: "https://github.com/osama-maree/chat-MERN-STACK",
  },
  {
    year: "2022",
    name: "Prototype pattern in Java",
    kind: "Design patterns",
    icon: "pattern",
    description: "The Prototype design pattern with both shallow and deep cloning.",
    stack: ["Java", "OOP"],
    url: "https://github.com/osama-maree/Prototype_Pattern_My_Implementation",
  },
];

// Leave company out to show a role without naming the employer.
export type Job = {
  role: string;
  company?: string;
  dates: string;
  current?: boolean;
  summary: string;
  tags: string[];
};

export const experience: Job[] = [
  {
    role: "Software Engineer",
    company: "Foothill Technology Solutions, LLC",
    dates: "Jun 2024 – Present",
    current: true,
    summary:
      "I build MCP integrations that connect AI models to tools, APIs and data, and an AI workflow that turns Jira tickets into implementation plans. I also build React and TypeScript features, and write the Cypress E2E and REST API tests that run in our CI.",
    tags: [
      "MCP",
      "Agentic workflows",
      "React",
      "TypeScript",
      "JavaScript",
      "React Query",
      "Node.js",
      "Cypress",
      "Unit testing",
      "REST API testing",
      "CI/CD",
    ],
  },
  {
    role: "Prompt Engineer",
    company: "Fratello Software House",
    dates: "Jan 2024 – Jun 2024",
    summary:
      "Rated AI model answers against a quality rubric, wrote and reviewed paired answers for training and evaluation datasets, and wrote up the reasoning behind each rating.",
    tags: ["LLM evaluation", "Prompt engineering"],
  },
  {
    role: "Frontend Intern",
    company: "Foothill Technology Solutions, LLC",
    dates: "Jul 2023 – Jan 2024",
    summary:
      "Trained in React, TypeScript and Git through project work, and built a travel and accommodation booking platform with user and admin flows as my final project.",
    tags: ["React", "TypeScript", "Git"],
  },
];

export const about = {
  paragraphs: [
    "I'm Osama, a software engineer from Salfeet, Palestine, with a B.Sc. in Computer Systems Engineering.",
    "My work covers the whole path: the React screen, the API behind it, the MCP server that lets an AI agent use that API, and the tests that catch it when a change breaks any of them.",
  ],
};

export const skills = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "Java", "C++", "SQL"] },
  {
    group: "Frontend",
    items: ["React", "React Query (TanStack)", "Redux Toolkit", "MUI", "Formik", "Microfrontends", "HTML5", "CSS3"],
  },
  { group: "Backend", items: ["Node.js", "Express", "FastAPI", "REST", "GraphQL", "MongoDB", "Sequelize"] },
  {
    group: "AI",
    items: ["AI agents", "Agentic workflows", "MCP", "LangGraph", "AI tool integration", "Prompt engineering", "LLM evaluation"],
  },
  {
    group: "Testing",
    items: ["Unit testing", "Jest", "pytest", "Cypress", "E2E", "Postman", "API and regression testing"],
  },
  { group: "Principles", items: ["SOLID", "OOP", "Design patterns", "Data structures and algorithms"] },
  { group: "Tools", items: ["Git", "GitHub Actions", "Docker", "Jira", "VS Code"] },
];

export const education = {
  degree: "B.Sc. in Computer Systems Engineering",
  school: "Palestine Technical University – Kadoorie",
  dates: "2019 – 2023",
  grade: "GPA 86%",
};

export const languages = [
  { name: "Arabic", level: "Native" },
  { name: "English", level: "Professional working proficiency" },
];

export const teaching =
  "I teach data structures, OOP, design patterns and algorithms in Arabic on YouTube.";

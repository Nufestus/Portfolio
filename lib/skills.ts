// Technologies documented in the résumé and the project repositories.
export const skillGroups = [
  {
    title: "Languages",
    icon: "code",
    items: ["C", "C++", "JavaScript", "TypeScript", "Bash"],
  },
  {
    title: "Frontend",
    icon: "frontend",
    items: ["HTML", "CSS", "React", "Next.js"],
  },
  {
    title: "Backend",
    icon: "server",
    items: ["Node.js", "Express", "REST APIs"],
  },
  { title: "Databases", icon: "database", items: ["PostgreSQL", "Prisma"] },
  {
    title: "AI",
    icon: "ai",
    items: [
      "Gemini API",
      "LLM orchestration",
      "RAG",
      "Document loading",
      "Tokenization",
      "Chunking",
    ],
  },
  {
    title: "Infrastructure",
    icon: "containers",
    items: ["Docker", "Docker Compose", "Linux", "Nginx"],
  },
  {
    title: "Systems & tools",
    icon: "terminal",
    items: ["Git", "Unix", "Sockets", "Process management", "MiniLibX"],
  },
] as const;

export type Project = {
  slug: string;
  title: string;
  category: string;
  date: string;
  status: string;
  role?: string;
  featured?: boolean;
  stack: string[];
  summary: string;
  contribution: string;
  overview: string;
  source?: string;
  visual:
    | "pitch"
    | "relay"
    | "fractol"
    | "infrastructure"
    | "shell"
    | "network"
    | "judge";
  sections: { title: string; body: string }[];
};

export const projects: Project[] = [
  {
    slug: "pitchmate",
    title: "PitchMate",
    category: "Full-stack application",
    date: "2026 — Present",
    status: "In development",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Express.js",
      "REST APIs",
      "PostgreSQL",
      "Prisma",
      "Docker",
      "Docker Compose",
    ],
    summary: "A football platform for managing teams and organizing matches.",
    contribution:
      "Frontend interfaces, backend services, and database models for teams, members, invitations, and friendships.",
    overview:
      "PitchMate connects amateur football players and teams. My work spans both the Next.js frontend and the Express backend, with a focus on making complete team and social workflows work across the stack.",
    visual: "pitch",
    source: "https://github.com/anouar-boukhmis/ft_transcendence",
    sections: [
      {
        title: "From interface to API",
        body: "I implement the React and Next.js interfaces alongside the Express REST endpoints that support team creation, team management, team memberships, and friendships. Working across both sides lets me connect the actions in the interface directly to application services.",
      },
      {
        title: "Modeling connected data",
        body: "I design Prisma models and PostgreSQL relationships for teams, members, invitations, and friendships. These relationships form the link between the backend logic and the workflows people use in the application.",
      },
      {
        title: "Running the stack",
        body: "Docker and Docker Compose coordinate the application environment alongside the Next.js frontend, Express API, Prisma, and PostgreSQL data layer.",
      },
    ],
  },
  {
    slug: "ai-support-desk",
    title: "AI Support Desk",
    category: "Full-stack application",
    date: "2026",
    status: "Completed",
    stack: [
      "Next.js",
      "TypeScript",
      "Express.js",
      "RAG",
      "Prisma",
      "PostgreSQL",
      "Docker",
      "Nginx",
    ],
    summary:
      "Order management and AI support that uses RAG to answer customer questions about policies.",
    contribution:
      "Built the interface, session authentication, user-scoped APIs, and persistent conversation history.",
    overview:
      "AI Support Desk, branded Relay, connects order management with AI support. It uses retrieval-augmented generation (RAG) to ground answers to customer policy questions in relevant documentation. The application combines a Next.js interface with an Express API and PostgreSQL database.",
    source: "https://github.com/Nufestus/AI-Support-Desk",
    visual: "relay",
    sections: [
      {
        title: "A connected customer workflow",
        body: "The interface includes account registration and login, an orders dashboard with search and filters, individual order pages, and conversation history. The browser communicates with the backend through a shared authenticated API client.",
      },
      {
        title: "Policy answers grounded in documentation",
        body: "The assistant uses retrieval-augmented generation (RAG) to answer customer questions about support policies. Relevant policy documentation is retrieved and supplied to the model, grounding its responses in the application's own information.",
      },
      {
        title: "Sessions and ownership",
        body: "The Express API uses HttpOnly session cookies and scrypt password hashing. Requests are validated, and order and conversation access is scoped to the signed-in user. Prisma connects these services to PostgreSQL.",
      },
      {
        title: "Application infrastructure",
        body: "Docker Compose connects the frontend, backend, PostgreSQL, and Nginx reverse proxy. Conversations and messages are stored per user and can be retrieved across sessions.",
      },
    ],
  },
  {
    slug: "ai-judge",
    title: "AI-Judge",
    category: "AI evaluation",
    date: "2026",
    status: "Integrated prototype",
    role: "Backend & AI orchestration",
    stack: [
      "TypeScript",
      "Express.js",
      "Gemini API",
      "LLM evaluation",
      "Next.js",
      "Zod",
      "Docker",
    ],
    summary:
      "Compare two prompts with parallel Gemini calls and an independent AI judge.",
    contribution:
      "Built the Express API and orchestrator, with isolated candidate calls, stage progress, and safe provider error handling.",
    overview:
      "AI-Judge, branded PrompTrial, compares two system prompts against a shared task. Two independent Gemini calls produce candidate responses, then a separate Judge evaluates the outputs. The interface presents progress, raw responses, scores, and a winner or tie.",
    source: "https://github.com/Nufestus/Ai-Judge",
    visual: "judge",
    sections: [
      {
        title: "Orchestrating a comparison",
        body: "I built the Express run API and orchestrator. Creating a run returns an ID immediately; the frontend polls snapshots as the two candidates and Judge progress. Run state records individual stage results and distinguishes completed, partial, and failed runs.",
      },
      {
        title: "Run state and provider failures",
        body: "Each candidate uses the same model settings and progresses independently. A failed candidate or Judge produces a partial or failed run while preserving available outputs. The API translates provider errors into safe categories without exposing credentials. Run state lives in an in-memory Map and resets when the server restarts.",
      },
      {
        title: "Team contributions",
        body: "Anouar implemented the frontend design and Judge, including score validation, randomized presentation order, reverse mapping, and winner rechecks. Adapters integrate those components with my API while preserving his scoring logic and interface design.",
      },
    ],
  },
  {
    slug: "ft-irc",
    title: "ft_irc",
    category: "Network programming",
    date: "2026",
    status: "Completed",
    stack: ["C++", "Sockets", "Networking"],
    summary:
      "An IRC server built with two teammates, with direct control over socket behavior.",
    contribution:
      "Owned the server-side implementation and collaborated on structure, debugging, and testing.",
    overview:
      "ft_irc is a C++ IRC server built in a team of three at 1337. I owned the server-side implementation, working with sockets and core networking behavior.",
    source: "https://github.com/Nufestus/IRC-Server",
    visual: "network",
    sections: [
      {
        title: "Working close to the network",
        body: "The implementation involved sockets and the core behavior of a network server. It was a practical way to understand how client connections relate to server-side operations and low-level system behavior.",
      },
      {
        title: "Building in a team",
        body: "We collaborated on project structure, debugging, and testing across the server's core use cases. My troubleshooting work contributed to the reduction in received bug reports documented in my resume.",
      },
    ],
  },
  {
    slug: "inception",
    title: "Inception",
    featured: false,
    category: "Infrastructure",
    date: "2026",
    status: "Completed",
    stack: ["Docker", "Docker Compose", "Linux", "Nginx", "MariaDB"],
    summary:
      "A complete multi-container environment, configured as one connected system.",
    contribution:
      "Independently built the environment and configured communication between its service containers.",
    overview:
      "Inception is a system administration project focused on containerized infrastructure. Nginx, a WordPress/PHP-FPM application, and MariaDB run as separate services connected with Docker Compose.",
    source: "https://github.com/Nufestus/DevOps-Project",
    visual: "infrastructure",
    sections: [
      {
        title: "Service boundaries",
        body: "Nginx provides the HTTPS entry point. WordPress runs with PHP-FPM in an application container, while MariaDB provides database persistence. Docker Compose defines how these isolated services communicate.",
      },
      {
        title: "Networking and persistence",
        body: "Docker networking isolates container traffic and provides service-name resolution between containers. Persistent volumes keep database and application data separate from the containers' writable layers.",
      },
    ],
  },
  {
    slug: "minishell",
    title: "minishell",
    category: "Systems programming",
    date: "2025",
    status: "Completed",
    stack: ["C", "Unix", "Parsing", "Processes"],
    summary:
      "A Unix shell implementation exploring command parsing and process execution.",
    contribution:
      "Implemented input parsing and the execution flow for core command-line operations.",
    overview:
      "minishell reproduces core command-line behavior in C. My contribution focused on interpreting commands and inputs, then implementing the execution flow that runs commands and manages shell operations.",
    source: "https://github.com/Nufestus/Minishell",
    visual: "shell",
    sections: [
      {
        title: "Interpreting input",
        body: "I worked on the parsing logic that turns user input into commands. This required understanding the relationship between the text entered at a prompt and the operations the shell needs to perform.",
      },
      {
        title: "Executing commands",
        body: "I implemented execution flow and shell operations, developing my understanding of process flow and systems-level programming in C.",
      },
    ],
  },
  {
    slug: "fract-ol",
    title: "Fract-ol",
    category: "Graphics programming",
    date: "2025",
    status: "Completed",
    stack: ["C", "MiniLibX", "Complex numbers"],
    summary:
      "An interactive fractal renderer with a Julia set that responds to the mouse.",
    contribution:
      "Mapped cursor coordinates to the complex parameter, recalculating the Julia set as the pointer moves.",
    overview:
      "Fract-ol explores the relationship between complex numbers and pixels. Instead of a fixed Julia-set parameter, I mapped the mouse position to the real and imaginary components so the shape changes interactively.",
    source: "https://github.com/Nufestus/Fract-ol",
    visual: "fractol",
    sections: [
      {
        title: "Math as an interaction",
        body: "The X and Y coordinates of the cursor map to the real and imaginary parts of the complex constant. Each pointer movement changes that constant and recalculates the fractal, making the effect of small parameter changes visible immediately.",
      },
    ],
  },
];

export const featuredProjects = projects.filter(
  (project) => project.featured !== false,
);

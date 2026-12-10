export const projects = [
  {
    number: "01",
    title: "AI Support Desk",
    category: "FULL-STACK CUSTOMER SUPPORT",
    date: "December 2026",
    status: "Completed",
    description:
      "Order information and support conversations in one place. A customer support application with an authenticated dashboard and persistent chat history.",
    stack: ["Next.js", "Express", "PostgreSQL", "Prisma", "Docker"],
    outcome:
      "Connected account authentication, order browsing, and saved conversations across the frontend and API.",
    problem:
      "Customers need a clear view of their orders and a place to ask for help. The project brings those workflows into one customer support interface, branded Relay.",
    ownership:
      "I built the Next.js interface and Express API, including cookie-based authentication, user-scoped order access, and conversation and message persistence with Prisma and PostgreSQL.",
    architecture: [
      "Next.js / Nginx",
      "Express REST API",
      "Prisma / PostgreSQL",
    ],
    note: "Docker Compose connects the frontend, API, reverse proxy, and database. The chat workflow stores messages and conversation history, while backend validation and ownership checks control access to each user's data.",
    href: "https://github.com/Nufestus/AI-Support-Desk",
    kind: "support",
  },
  {
    number: "02",
    title: "PitchMate",
    category: "FULL-STACK APPLICATION",
    date: "2026 — Present",
    status: "In development",
    description:
      "Less time finding a team. More time on the pitch. A platform connecting amateur football teams and helping them organize games.",
    stack: ["Next.js", "Express", "Prisma", "PostgreSQL"],
    outcome:
      "Team creation, memberships, invitations, and friendships connected from database to interface.",
    problem:
      "Organizing amateur football depends on people finding each other and managing teams. PitchMate brings those connected workflows into one application.",
    ownership:
      "I own end-to-end development of team creation, team management, memberships, and friendships, spanning the React/Next.js interface and Node.js/Express REST APIs.",
    architecture: [
      "React / Next.js",
      "Express REST API",
      "Prisma / PostgreSQL",
    ],
    note: "The data model connects teams, members, invitations, and friendships. Backend services expose those relationships to the frontend workflows.",
    kind: "pitch",
  },
  {
    number: "03",
    title: "Inception",
    category: "INFRASTRUCTURE",
    date: "June 2026",
    status: "Completed",
    description:
      "Separate services. One coherent system. A complete containerized environment, built and connected from the ground up.",
    stack: ["Docker", "Docker Compose", "Linux"],
    outcome:
      "Independently built and integrated the complete multi-container environment.",
    problem:
      "A collection of services only becomes a working stack when the containers can communicate and run together correctly.",
    ownership:
      "I independently built the Docker environment and Compose configuration, connected the service containers, and verified that the full stack worked as a unified system.",
    architecture: ["Docker Compose", "Service containers", "Linux host"],
    note: "The focus was service integration: configuring communication between containers and understanding how infrastructure choices affect the application as a whole.",
    kind: "containers",
  },
  {
    number: "04",
    title: "ft_irc",
    category: "NETWORK PROGRAMMING",
    date: "June 2026",
    status: "Completed",
    description:
      "Closer to the wire. An IRC server in C++, built with two teammates to explore sockets and core networking behavior.",
    stack: ["C++", "Sockets", "Networking"],
    outcome:
      "Owned the server-side implementation and collaborated on debugging and stability.",
    problem:
      "Building an IRC server means handling connections and networking behavior directly, while keeping the server stable across its core use cases.",
    ownership:
      "In a team of three, I owned the server-side implementation and worked with sockets. We collaborated on project structure, debugging, and testing.",
    architecture: ["IRC clients", "Socket connections", "C++ server"],
    note: "A hands-on study of network programming, low-level system behavior, and shared debugging. Troubleshooting work contributed to a 40% reduction in received bug reports, as recorded in my resume.",
    kind: "terminal",
  },
  {
    number: "05",
    title: "minishell",
    category: "SYSTEMS PROGRAMMING",
    date: "April 2025",
    status: "Completed",
    description:
      "Understanding what happens after Enter. A shell in C that reproduces core command-line behavior.",
    stack: ["C", "Unix", "Parsing", "Processes"],
    outcome:
      "Implemented command parsing and execution flow for core shell operations.",
    problem:
      "A shell needs to turn raw input into commands, then execute those commands and manage the resulting process flow.",
    ownership:
      "I handled parsing logic to interpret commands and inputs, and implemented the execution flow to run commands and manage shell operations.",
    architecture: ["Command input", "Parser", "Execution / processes"],
    note: "This project deepened my understanding of command parsing, process flow, and systems-level programming in C.",
    kind: "shell",
  },
] as const;

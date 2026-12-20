import { ArrowIcon } from "./icons";

type ArchitectureKind =
  "pitch" | "infrastructure" | "shell" | "network" | "judge";

const titles = {
  pitch: "PitchMate",
  judge: "AI-Judge",
  infrastructure: "Inception",
  shell: "minishell",
  network: "ft_irc",
};

const structures = {
  judge: [
    ["Interface", "Next.js", "Task · Two prompts · Results"],
    ["Orchestration", "Express.js", "Run API · Stage progress · Safe errors"],
    ["AI evaluation", "Gemini", "Two candidates · Separate Judge"],
  ],
  pitch: [
    ["Interface", "Next.js", "Teams · Members · Friendships"],
    ["REST API", "Express.js", "Application services"],
    ["Data", "PostgreSQL", "Prisma models & relationships"],
  ],
  infrastructure: [
    ["HTTPS entry point", "Nginx", "TLS termination"],
    ["Application", "WordPress", "PHP-FPM"],
    ["Persistence", "MariaDB", "Database volume"],
  ],
  shell: [
    ["Input", "Command line", "User commands"],
    ["Interpretation", "Parser", "Input → command structure"],
    ["Process flow", "Execution", "Run commands & shell operations"],
  ],
  network: [
    ["Connection", "IRC clients", "Client input"],
    ["Transport", "Sockets", "Network communication"],
    ["Application", "C++ server", "Server-side behavior"],
  ],
};

export function Architecture({ kind = "pitch" }: { kind?: ArchitectureKind }) {
  return (
    <div className={`architecture architecture-${kind}`}>
      <div className="architecture-heading">
        <span>{titles[kind]}</span>
        <span>System architecture</span>
      </div>
      <ol className="architecture-nodes">
        {structures[kind].map(([label, title, note], index) => (
          <li key={title}>
            {index > 0 && (
              <ArrowIcon direction="right" className="architecture-connector" />
            )}
            <span>{label}</span>
            <strong>{title}</strong>
            <p>{note}</p>
          </li>
        ))}
      </ol>
      <p className="architecture-footer">
        {kind === "judge"
          ? "Independent candidate calls · separate evaluation · run snapshots"
          : kind === "pitch"
            ? "Frontend → API → database. End-to-end feature development."
            : kind === "infrastructure"
              ? "Docker Compose · isolated services · persistent data"
              : kind === "shell"
                ? "C · Unix · command parsing & process execution"
                : "C++ · sockets · network programming"}
      </p>
    </div>
  );
}

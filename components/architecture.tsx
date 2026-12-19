import { ArrowIcon } from "./icons";

type ArchitectureKind = "pitch" | "infrastructure" | "shell" | "network";

const structures = {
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
        <span>
          {kind === "pitch"
            ? "PitchMate"
            : kind === "infrastructure"
              ? "Inception"
              : kind === "shell"
                ? "minishell"
                : "ft_irc"}
        </span>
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
        {kind === "pitch"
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

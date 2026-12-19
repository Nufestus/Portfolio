"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { ArrowIcon, LayerIcon } from "./icons";

const layers = [
  {
    name: "Interface",
    heading: "Where people meet the product.",
    description:
      "I connect React and Next.js interfaces to real application workflows, from team management to customer support conversations.",
    tools: ["React", "Next.js", "TypeScript", "HTML & CSS"],
    nodes: ["User interaction", "React interface", "API client"],
    note: "Components → pages → complete workflows",
  },
  {
    name: "Application",
    heading: "The logic behind every interaction.",
    description:
      "I build Express services and REST APIs that turn interface actions into reliable workflows, with authentication and access scoped to the signed-in user.",
    tools: ["Node.js", "Express", "REST APIs", "Session authentication"],
    nodes: ["HTTP request", "Application service", "Data access"],
    note: "Routes → services → data access",
  },
  {
    name: "Data & AI",
    heading: "Information with a useful purpose.",
    description:
      "I model connected application data with Prisma and PostgreSQL, and build RAG pipelines that retrieve relevant documentation for AI support answers.",
    tools: ["PostgreSQL", "Prisma", "RAG", "Document chunking"],
    nodes: ["Documentation", "Retrieval", "Grounded answer"],
    note: "Load → chunk → retrieve → answer",
  },
  {
    name: "Systems",
    heading: "A foundation beneath the framework.",
    description:
      "C, C++, and Unix projects taught me to work with processes, sockets, and service boundaries. Docker Compose brings that systems perspective to my web applications.",
    tools: ["C & C++", "Unix", "Docker", "Linux"],
    nodes: ["Entry point", "Isolated services", "Persistent data"],
    note: "Networking · processes · deployment",
  },
];

export function ExpertiseTabs() {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  function handleKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % layers.length;
    else if (event.key === "ArrowLeft")
      next = (index - 1 + layers.length) % layers.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = layers.length - 1;
    else return;
    event.preventDefault();
    setSelected(next);
    tabs.current[next]?.focus();
  }
  return (
    <div className="expertise-explorer" data-reveal>
      <div
        className="expertise-tabs"
        role="tablist"
        aria-label="Explore my engineering skills"
      >
        {layers.map((layer, index) => (
          <button
            key={layer.name}
            ref={(node) => {
              tabs.current[index] = node;
            }}
            id={`layer-tab-${index}`}
            role="tab"
            type="button"
            aria-selected={selected === index}
            aria-controls={`layer-panel-${index}`}
            tabIndex={selected === index ? 0 : -1}
            onClick={() => setSelected(index)}
            onKeyDown={(event) => handleKey(event, index)}
          >
            <span className="tab-number">0{index + 1}</span>
            {layer.name}
            <ArrowIcon direction="down" />
          </button>
        ))}
      </div>
      {layers.map((layer, index) => (
        <div
          key={layer.name}
          id={`layer-panel-${index}`}
          role="tabpanel"
          aria-labelledby={`layer-tab-${index}`}
          hidden={selected !== index}
          tabIndex={0}
          className="expertise-panel"
        >
          <div className="expertise-description">
            <LayerIcon />
            <h3>{layer.heading}</h3>
            <p>{layer.description}</p>
            <ul className="technology-list">
              {layer.tools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </div>
          <div className="layer-diagram">
            <p className="eyebrow">A connected way of thinking</p>
            <ol>
              {layer.nodes.map((node, i) => (
                <li key={node}>
                  <span>0{i + 1}</span>
                  <strong>{node}</strong>
                  {i < layer.nodes.length - 1 && <ArrowIcon direction="down" />}
                </li>
              ))}
            </ol>
            <p className="diagram-note">{layer.note}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

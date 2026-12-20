"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { ArrowIcon, LayerIcon } from "./icons";

const layers = [
  {
    name: "Frontend",
    heading: "React & Next.js",
    description:
      "Interfaces for team management, order tracking, and support conversations.",
    tools: ["React", "Next.js", "TypeScript", "HTML & CSS"],
    nodes: ["User interaction", "React interface", "API client"],
  },
  {
    name: "Backend",
    heading: "Express APIs",
    description:
      "REST APIs with validation, authentication, and user-scoped access.",
    tools: ["Node.js", "Express", "REST APIs", "Session authentication"],
    nodes: ["HTTP request", "Application service", "Data access"],
  },
  {
    name: "Data & AI",
    heading: "PostgreSQL & RAG",
    description:
      "Relational data models and document retrieval for AI support answers.",
    tools: ["PostgreSQL", "Prisma", "RAG", "Document chunking"],
    nodes: ["Documentation", "Retrieval", "Grounded answer"],
  },
  {
    name: "Systems",
    heading: "C, C++ & Docker",
    description: "Shells, socket servers, and containerized applications.",
    tools: ["C & C++", "Unix", "Docker", "Linux"],
    nodes: ["Entry point", "Isolated services", "Persistent data"],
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
            <ol>
              {layer.nodes.map((node, i) => (
                <li key={node}>
                  <span>0{i + 1}</span>
                  <strong>{node}</strong>
                  {i < layer.nodes.length - 1 && <ArrowIcon direction="down" />}
                </li>
              ))}
            </ol>
          </div>
        </div>
      ))}
    </div>
  );
}

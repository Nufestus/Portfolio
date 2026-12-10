export function SystemArt() {
  return (
    <figure
      className="system-art"
      aria-label="An exploded architectural drawing of interface, application, and infrastructure layers"
    >
      <div className="art-corner corner-tl" />
      <div className="art-corner corner-br" />
      <span className="art-label">FIG. 01 / UNDER THE SURFACE</span>
      <svg viewBox="0 0 440 370" fill="none" aria-hidden="true">
        <defs>
          <pattern
            id="dots"
            width="16"
            height="16"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="1" cy="1" r=".7" fill="currentColor" opacity=".17" />
          </pattern>
        </defs>
        <rect width="440" height="370" fill="url(#dots)" />
        <g
          stroke="currentColor"
          strokeWidth="1"
          opacity=".25"
          strokeDasharray="3 5"
        >
          <path d="M90 125v154M220 54v160M350 125v154M220 201v152" />
        </g>
        <g className="art-layer layer-bottom">
          <path
            d="m90 251 130-72 130 72-130 74Z"
            fill="var(--bg-surface)"
            stroke="currentColor"
            strokeWidth="1.1"
          />
          <path
            d="m90 251 130 74 130-74v15l-130 74-130-74Z"
            fill="var(--bg-canvas)"
            stroke="currentColor"
            strokeWidth="1.1"
          />
          <path d="M220 325v15" stroke="currentColor" />
          <path
            d="m147 248 72-40 75 42-73 41Z"
            stroke="currentColor"
            opacity=".4"
          />
          <path
            d="m165 250 55-30 55 30-55 31Z"
            stroke="currentColor"
            opacity=".25"
          />
        </g>
        <g className="art-layer layer-middle">
          <path
            d="m90 187 130-73 130 73-130 74Z"
            fill="var(--bg-surface)"
            stroke="currentColor"
            strokeWidth="1.1"
          />
          <path
            d="m90 187 130 74 130-74v13l-130 74-130-74Z"
            fill="var(--bg-canvas)"
            stroke="currentColor"
            strokeWidth="1.1"
          />
          <path d="M220 261v13" stroke="currentColor" />
          <g stroke="currentColor" opacity=".5">
            <path d="m151 183 32-18 32 18-32 18Z" />
            <path d="m225 183 32-18 32 18-32 18Z" />
            <path d="m188 204 32-18 32 18-32 18Z" />
          </g>
        </g>
        <g className="art-layer layer-top">
          <path
            d="m90 119 130-73 130 73-130 74Z"
            fill="var(--bg-canvas)"
            stroke="currentColor"
            strokeWidth="1.1"
          />
          <path
            d="m90 119 130 74 130-74v13l-130 74-130-74Z"
            fill="var(--bg-surface)"
            stroke="currentColor"
            strokeWidth="1.1"
          />
          <path d="M220 193v13" stroke="currentColor" />
          <path
            d="m130 119 90-50 90 50-90 51Z"
            stroke="currentColor"
            opacity=".35"
          />
          <path d="m145 119 75-42 75 42-75 43Z" fill="var(--bg-surface)" />
          <path
            d="m163 111 42-23m-31 30 58-32m-47 38 30-17"
            stroke="currentColor"
            opacity=".45"
          />
          <path
            d="m237 126 22-12 22 12-22 13Z"
            stroke="currentColor"
            opacity=".6"
          />
        </g>
        <g stroke="currentColor" opacity=".45">
          <path d="m350 119 31-18h22M350 187l31-18h22M350 251l31-18h22" />
          <circle cx="350" cy="119" r="2.5" fill="var(--bg-canvas)" />
          <circle cx="350" cy="187" r="2.5" fill="var(--bg-canvas)" />
          <circle cx="350" cy="251" r="2.5" fill="var(--bg-canvas)" />
        </g>
        <g fill="currentColor" fontSize="8" fontFamily="monospace" opacity=".7">
          <text x="382" y="95">
            UI
          </text>
          <text x="382" y="163">
            API
          </text>
          <text x="382" y="227">
            DATA
          </text>
        </g>
      </svg>
      <figcaption>Thoughtful at every layer.</figcaption>
    </figure>
  );
}

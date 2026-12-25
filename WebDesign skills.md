---
name: web-design
description: Design, implement, and audit distinctive full-stack engineering portfolios in Next.js, using editorial composition, verified project content, real application assets, and purposeful interactions.
---

# WebDesign Skills

Use this guide to turn a portfolio brief into a complete, inspected website. These standards capture the design decisions and practical lessons from Ahmed Ammisse’s portfolio. Treat the personal preferences below as defaults for this project, and follow newer explicit user instructions when they change the brief.

## Identity and content

- Display **Ahmed Ammisse** clearly in the navigation. Do not replace the name with an unexplained initials mark such as “aa.”
- Make **Full-Stack Software Engineer** prominent in the first viewport. Communicate frontend, backend, databases, systems programming, and infrastructure; do not position Ahmed exclusively as a frontend developer or designer.
- Keep the introduction factual and short: “I build full-stack applications, from user interfaces and APIs to databases and deployment.”
- Preserve verified education, contributions, contact details, repository links, and the working résumé download.
- Use the latest user-approved project status consistently across the website and documents being updated. A status label does not establish that an unverified feature exists. Describe the actual implementation without inventing capabilities, employment, metrics, or results.
- Distinguish a project’s capabilities from Ahmed’s personal contribution, especially on team projects.

## Art direction

The current direction is dark, architectural, and contemporary, inspired by the atmosphere and numbered sections of Anouar Boukhmis’s portfolio. Keep the web development identity, real application previews, and the existing Liquid Chrome. A site-wide Julia set reacts to pointer movement and shares its palette with the Chrome. Use blue accents and readable surfaces over the background. This newer user direction supersedes the earlier light theme.

| Token | Default |
| --- | --- |
| Canvas | `#090D14` |
| Blue surface | `#101722` |
| Secondary surface | `#182638` |
| Primary text | `#EEF4FC` |
| Muted text | `#A2B0C1` |
| Accent / focus | `#87CAFF` |
| Subtle border | `#293548` |
| Project graphite | `#101722` |
| Metallic gray | `#B8C3CF` |

Define semantic CSS variables and map them into Tailwind. Adjust values when contrast or composition requires it. Do not revive a superseded theme or add a theme switcher without a reason in the current brief.

Establish the content width, shared gutters, typography scale, section spacing, image ratios, and interaction timing before styling individual sections. Align navigation, project information, About, and Contact to the same grid. Use whitespace and type hierarchy to distinguish sections instead of unrelated containers.

Choose one primary contemporary sans-serif, such as Inter or Geist, with monospace reserved for useful technical metadata. Use large type selectively, controlled line breaks, and comfortable reading sizes. Avoid uppercase microtext as the default voice of the entire page.

### References

When requested to use references, inspect their actual rendered pages as well as their content before implementing. Extract principles rather than branding or complete layouts:

- [Dennis Snellenberg](https://dennissnellenberg.com/): asymmetric composition and substantial project presentation.
- [Rauno Freiberg](https://rauno.me/): typographic confidence and deliberate interaction.
- [Paco Coursey](https://paco.me/) and [Emil Kowalski](https://emilkowal.ski/): restraint, readable content, and careful details.
- [Maxime Heckel](https://maximeheckel.com/): technical work demonstrated through real visual output.
- [Brittany Chiang](https://brittanychiang.com/): clear professional identity and evidence-backed engineering contributions.

## Number labels

Do not add decorative 01/02/03 labels to navigation, skill tabs, section headings, or project cards. Keep dates and mathematical values intact.

## Surface and navigation preference

The user wants translucent plastic surfaces inspired by the supplied rounded navigation reference: separate identity and navigation capsules, soft white highlights, subtle blur, blue icon tiles, and a white/blue/black palette. Apply the material consistently to cards and controls. Use short hover, press, menu, and active-state transitions with reduced-motion support.

## Skills section

Show concrete technologies verified against the résumé and project repositories, grouped in visible rows: Languages, Frontend, Backend, Databases, AI, Infrastructure, and Systems & tools. Avoid abstract workflow diagrams, hidden skill tabs, generic descriptions, and invented proficiency ratings. Keep the plastic surface and bold Lucide category icons.

## Copy preference

The user explicitly wants minimal copy. Use direct headings (Projects, About, Skills, Contact), factual descriptions, and action labels. Avoid slogans, section subtitles, repeated introductions, decorative captions, and repeated contributions on homepage cards. Keep detailed ownership and technical explanations on project pages.

## Remove generic patterns

The user now prefers a compact two-column project card grid like Anouar’s portfolio. Group all projects together with descriptions, contributions, technology tags, and bold Lucide icons. Show project screenshots and recordings only on the individual case-study pages.

Avoid bento grids, excessive rounded containers, floating technology logos, skill bars, decorative code, fake terminals, fake dashboards, arbitrary gradients, glowing borders, unnecessary glass effects, stock portraits, and invented statistics. Do not fill every empty area with labels or graphics.

Remove generic marketing copy such as “Turning ideas into reality,” “Engineering tomorrow,” and “Crafted with precision.” Each sentence should add specific information. Remove repeated introductions, section explanations, and multiple paraphrases of the same contribution.

Keep arrows attached to actual navigation or meaningful technical relationships. Apply hover treatment and pointer cursors to interactive elements, not static containers.

## Real project assets

1. Inspect the repository, imported project folders, provided archives, and verified project repositories before requesting assets.
2. Prefer actual application screenshots, original recordings, and supplied project assets. Do not generate application screens or fabricate logged-in users, orders, or team data for a convincing preview.
3. If assets are absent, identify what is missing. Continue independent work with verified information; a useful architecture view can stand in temporarily when it communicates the real system.
4. Recheck the workspace when the user says they imported something. Newly supplied folders may resolve an earlier asset gap.
5. Run imported applications in a temporary copy when possible. Avoid modifying an unrelated project merely to obtain a screenshot.
6. A capture of a public page may reproduce the application’s documented anonymous session response when its backend is unavailable. Do not use this to bypass protected pages or invent business data. Record the capture conditions.

Capture at sufficient resolution for the displayed size and device pixel ratio. Hide development toolbars, not application content. Crop deliberately, preserve aspect ratios, and avoid unnecessary browser or device mockups around screenshots.

Use `next/image` with explicit dimensions and accurate `sizes`. Preload only important above-the-fold imagery. Keep recordings static until the visitor chooses to play them, and provide a pause control. Preserve asset provenance and third-party licenses.

## Liquid Chrome

When the brief requests Liquid Chrome, use the official [React Bits component](https://reactbits.dev/backgrounds/liquid-chrome). Verify the current installation instructions and TypeScript source. CLI installation or the official source-copy workflow are both appropriate; do not assume an older API or dependency list is still current.

- Confine the visual to an intentional hero frame. Keep the title and introduction outside the shader so they remain readable.
- Tune silver tones, ice-blue reflections, distortion, speed, exposure, and roughness together. Avoid colorful smoke or a generic CSS replacement.
- Load the interactive implementation client-side without blocking server-rendered content.
- Keep pointer coordinates and simulation values outside React state so pointer movement does not cause React renders.
- Refresh settings refs inside an effect rather than mutating refs during render when adapting vendor code to the project’s React lint rules.
- Bound rendering cost. This implementation uses a device-pixel-ratio cap of 1 on touch devices and 1.5 on desktop, reduced detail on touch, and disabled touch ripples.
- Respect reduced motion with a still captured from the actual shader. The same still should remain useful with JavaScript disabled or WebGL unavailable.
- Reveal the canvas only after a successful render. Restore the still on context loss.
- Provide pause/play for continuous motion. Suspend offscreen or hidden-page animation and clean up animation frames, listeners, observers, programs, textures, framebuffers, and vertex arrays.
- Verify interaction and resource cleanup in a browser; a successful build does not prove WebGL works.

Add further animation only when it improves feedback or comprehension. Prefer transform and opacity, short controlled transitions, and no scroll hijacking or long loading sequence.

## Julia background

- The Julia set is the full-site background, not a replacement for Liquid Chrome.
- Pointer X and Y change the real and imaginary parts of `c` in `z(n+1) = z(n)^2 + c`.
- Keep the fractal and Chrome on the same live palette. Read palette values outside React’s pointer render cycle.
- Render only when parameters or viewport dimensions change; stop work in hidden tabs and release GPU resources.
- Keep the freeze control, keyboard-accessible parameter sliders, presets, CPU renderer, and real static fallback.
- Preserve readable content contrast and a usable mobile control panel.

## Project storytelling

Featured project order: **PitchMate**, **AI Support Desk**, **AI-Judge**, **ft_irc**, **minishell**, then **Fract-ol**. Keep Inception available as a case study outside the homepage grid; the larger applications already demonstrate container infrastructure. Keep Fract-ol after ft_irc.

Lead with **PitchMate** in this portfolio. Explain the relationship between its Next.js/React interface, Express REST API, Prisma/PostgreSQL data model, and Docker environment. State Ahmed’s work on teams, memberships, invitations, and friendships across frontend and backend.

Keep AI Support Desk visible alongside verified systems and graphics projects. Preserve its approved completed status while describing implemented authentication, order access, conversation persistence, and infrastructure accurately.

For each project, provide a factual description, actual contribution, compact stack information, and a valid case-study or repository link. Give substantial application work room for real imagery. Systems projects can use concise technical diagrams or original demonstrations instead of fake application windows.

Create a dedicated page when the engineering work benefits from more explanation. Include the problem, ownership, relevant architecture and decisions, and actual assets. Keep the page proportional to the available evidence. A diagram should explain real relationships, not serve as a decorative filler image.

## Icons

Use Lucide React through `components/icons.tsx`. The user prefers bold icons: keep a consistent 2.5px stroke and non-scaling strokes for small controls. Use library icons for navigation, playback, settings, location, and copy actions instead of thin custom SVGs or Unicode substitutes.

## Next.js implementation

- Preserve the existing App Router, TypeScript, Tailwind, package manager, and repository conventions unless a change is necessary.
- Read applicable `AGENTS.md` instructions and version-matched Next.js documentation before making framework-specific changes.
- Keep content, layouts, and project data server-rendered. Isolate client code to the menu, WebGL study, recording controls, and other interactive leaves.
- Use descriptive names and straightforward components. Avoid extra hooks, animation libraries, state managers, or dependencies when the feature does not need them.
- Use `Link` for internal routes, real anchors for downloads and external destinations, and valid IDs for section navigation.
- Implement mobile navigation deliberately: readable targets, keyboard operation, Escape handling, and closing after a selection.
- Keep the normal production build compatible with Vercel. Do not require a local backend or private environment variables just to render the portfolio.

Current content locations are `lib/projects.ts`, `app/page.tsx`, and `app/work/[slug]/page.tsx`. Shared tokens live in `app/globals.css`. The résumé download is `public/ahmed_resume.pdf`.

## Résumés and READMEs

Apply these only when the task includes those documents:

- Keep the portfolio README about Ahmed’s background, projects, education, and skills when that is the requested purpose. Do not replace it with scaffold or deployment documentation.
- For a project README, explain what the project does, its current features, architecture, stack, and accurate completion status. Verify commands against the actual package scripts.
- For a résumé update, retain existing facts, add the requested contribution, and keep an editable source alongside the generated PDF. Check page count, text readability, links, and clipping.
- Update the website download and any other copy the user asked to change. Back up an original before replacing it, and respect filesystem permissions for copies outside the workspace.

## Verification and delivery

Inspect the rendered site, not just its CSS. At minimum, check 375px, 768px, and 1440px; include a large desktop width when the composition calls for it. Review every unique page layout for wrapping, crop quality, shared alignment, readable metadata, and excess whitespace.

Verify one `main`, a coherent heading hierarchy, keyboard focus, mobile menu behavior, contrast, image loading, project links, recording controls, and the résumé download. Check reduced motion, unavailable WebGL, and disabled JavaScript for a shader-based portfolio. Automated accessibility checks supplement visual and keyboard inspection.

Run relevant lint, type, and production-build checks. Run standalone type checking after the build when both depend on generated `.next/types` files; running them concurrently can create a false missing-file failure. If software WebGL makes full-page captures slow, use the real static fallback for layout captures and test the live shader separately.

After checks pass, broaden testing only when a new change, failure, or unresolved concern justifies it. Finish with the concrete result, meaningful validation, and any real limitation. Do not claim that a GitHub push proves a production deployment succeeded.

When the user has already authorized pushing ongoing work, preserve that authorization, commit the relevant changes, push without force, and verify the remote matches. This skill itself does not authorize publishing, bypassing hooks, or changing unrelated repositories. Keep incomplete work explicitly labeled when the user requests a work-in-progress snapshot, and report failing checks honestly.

import type { Project } from "../lib/types";

/** Projects / publications, most prominent first. */
export const projects: Project[] = [
  {
    title: "Differentiable Simulation for Soft-Body Design",
    authors: [
      { name: "Your Name", me: true },
      { name: "A. Coauthor" },
      { name: "B. Advisor" },
    ],
    venue: "SIGGRAPH 2026",
    description:
      "A differentiable physics engine for soft bodies that turns design goals into gradient-based optimization, letting users sculpt behaviour rather than geometry.",
    links: [
      { label: "Project page", href: "#" },
      { label: "Paper", href: "#" },
      { label: "arXiv", href: "#" },
      { label: "Code", href: "#" },
      { label: "Video", href: "#" },
    ],
  },
  {
    title: "Neural Material Fields for Real-Time Rendering",
    authors: [{ name: "Your Name", me: true }, { name: "C. Researcher" }],
    venue: "Preprint",
    description:
      "A compact neural representation of spatially-varying materials that renders in real time while preserving high-frequency appearance detail.",
    links: [
      { label: "Project page", href: "#" },
      { label: "arXiv", href: "#" },
      { label: "Demo", href: "#" },
    ],
  },
  {
    title: "Learning Physical Priors from Video",
    authors: [
      { name: "D. Collab" },
      { name: "Your Name", me: true },
      { name: "B. Advisor" },
    ],
    venue: "NeurIPS 2025",
    description:
      "Self-supervised learning of physical priors directly from raw video, enabling plausible forward prediction without labelled dynamics.",
    links: [
      { label: "Paper", href: "#" },
      { label: "arXiv", href: "#" },
      { label: "Code", href: "#" },
    ],
  },
];

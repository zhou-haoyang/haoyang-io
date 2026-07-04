import type { Project } from "../lib/types";

const HAOYANG = { name: "Haoyang Zhou", me: true };

/** Projects / publications, most prominent first. */
export const projects: Project[] = [
  {
    title:
      "Closed-Form Construction of Voronoi Diagrams with Star-Shaped Metrics",
    authors: [
      HAOYANG,
      { name: "Logan Numerow", href: "https://inf.ethz.ch/people/people-atoz/person-detail.Mjc2ODg0.TGlzdC8zMDQsLTIxNDE4MTU0NjA=.html" },
      { name: "Stelian Coros", href: "https://crl.ethz.ch/people/coros/" },
      { name: "Bernhard Thomaszewski", href: "https://thomaszewski.com/" },
    ],
    venue: ["ToG", "SIGGRAPH Asia 2025"],
    description:
      "Diverse, smoothly graded decorative patterns and mechanical metamaterials with controllable properties.",
    figure: "/projects/closed-form-ssmvd.png",
    links: [
      // { label: "Project page", href: "#" },
      { label: "Demo", href: "https://ssmvd.haoyang.io/" },
      { label: "Paper", href: "https://doi.org/10.1145/3763296" },
      // { label: "arXiv", href: "#" },
      { label: "Code", href: "https://github.com/zhou-haoyang/ssmvd" },
      // { label: "Video", href: "#" },
      { label: "Slides", href: "https://www.icloud.com/keynote/036lErjBS7y9mGKStJPA3NgGw#SA25-Slides-Final"}
    ],
  },
  {
    title: "A unified spatial-angular structured light for single-view acquisition of shape and reflectance",
    authors: [
      // Xianmin Xu, Yuxin Lin, Haoyang Zhou, Chong Zeng, Yaxin Yu, Kun Zhou, Hongzhi Wu
      { name: "Xianmin Xu" },
      { name: "Yuxin Lin" },
      HAOYANG,
      { name: "Chong Zeng", href: "https://www.chong-zeng.com/" },
      { name: "Yaxin Yu" },
      { name: "Kun Zhou", href: "http://kunzhou.net/" },
      { name: "Hongzhi Wu", href: "https://svbrdf.github.io/" },
    ],
    venue: ["CVPR"],
    description:
      "A differentiable structured-light system for jointly capturing high-quality geometry and reflectance from a single viewpoint.",
    figure: "/projects/structured-light.png",
    links: [
      { label: "Paper", href: "http://openaccess.thecvf.com/content/CVPR2023/papers/Xu_A_Unified_Spatial-Angular_Structured_Light_for_Single-View_Acquisition_of_Shape_CVPR_2023_paper.pdf" },
    ],
  },
  // {
  //   title: "Differentiable Simulation for Soft-Body Design",
  //   authors: [
  //     { name: "Your Name", me: true },
  //     { name: "A. Coauthor" },
  //     { name: "B. Advisor" },
  //   ],
  //   venue: "SIGGRAPH 2026",
  //   description:
  //     "A differentiable physics engine for soft bodies that turns design goals into gradient-based optimization, letting users sculpt behaviour rather than geometry.",
  //   links: [
  //     { label: "Project page", href: "#" },
  //     { label: "Paper", href: "#" },
  //     { label: "arXiv", href: "#" },
  //     { label: "Code", href: "#" },
  //     { label: "Video", href: "#" },
  //   ],
  // },
];

export const SECTIONS = ["hero", "lab", "projects", "about"];

export const NAV_SECTIONS = ["projects", "about"];

export const LINKS = {
  github: "https://github.com/AlexandreBbr",
  linkedin: "https://www.linkedin.com/in/alexandre-b-b123a91b8/",
};

export const STACK = [
  { key: "languages", items: ["C", "C++", "Rust", "Python", "TypeScript"] },
  { key: "web", items: ["React", "Node.js", "Tailwind CSS", "WebAssembly"] },
  { key: "quantum", items: ["Qiskit", "NumPy", "Numba", "OpenQASM"] },
];

export const PROJECTS = [
  {
    id: "pulsar",
    image: "/projects/pulsar.webp",
    group: "pro",
    title: "Pulsar · Neutron",
    techs: ["Rust"],
    github: "https://github.com/Pulsar-Engine/Neutron",
  },
  {
    id: "zappy",
    image: "/projects/zappy.webp",
    group: "pro",
    title: "Zappy",
    techs: ["Python", "C", "C++", "Sockets"],
    github: "https://github.com/AlexandreBbr/zappy",
  },
  {
    id: "raytracer",
    image: "/projects/raytracer.webp",
    group: "pro",
    title: "Raytracer",
    techs: ["C++", "libconfig++", "Multithreading"],
    github: "https://github.com/AlexandreBbr/raytracer",
  },
  {
    id: "qsim",
    image: "/projects/qsim.webp",
    group: "perso",
    title: "qsim",
    techs: ["Python", "NumPy", "Numba", "Qiskit"],
  },
  {
    id: "qalgo",
    image: "/projects/qalgo.webp",
    group: "perso",
    title: "qalgo-hardware",
    techs: ["Python", "Qiskit", "Qiskit Aer"],
  },
];

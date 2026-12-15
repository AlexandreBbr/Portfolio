import {
  SiC, SiCplusplus, SiNodedotjs, SiNumba, SiNumpy, SiPython, SiQiskit, SiReact, SiRust,
  SiTailwindcss, SiTypescript, SiWebassembly,
} from "react-icons/si";

const icons = {
  C: [SiC, "text-blue-300"],
  "C++": [SiCplusplus, "text-blue-300"],
  Rust: [SiRust, "text-orange-300"],
  Python: [SiPython, "text-yellow-300"],
  TypeScript: [SiTypescript, "text-blue-400"],
  React: [SiReact, "text-cyan-400"],
  "Node.js": [SiNodedotjs, "text-green-400"],
  "Tailwind CSS": [SiTailwindcss, "text-sky-400"],
  WebAssembly: [SiWebassembly, "text-violet-300"],
  Qiskit: [SiQiskit, "text-violet-300"],
  "Qiskit Aer": [SiQiskit, "text-violet-300"],
  NumPy: [SiNumpy, "text-sky-300"],
  Numba: [SiNumba, "text-sky-300"],
};

export default function TechIcon({ name }) {
  const entry = icons[name];
  if (!entry) return null;
  const [Icon, color] = entry;
  return <Icon className={`shrink-0 ${color}`} aria-hidden="true" />;
}

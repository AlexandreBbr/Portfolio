import { m } from "framer-motion";

export default function SectionWrapper({ id, children, className = "" }) {
  return (
    <m.section
      id={id}
      className={`max-w-6xl mx-auto px-4 ${className}`}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5 }}
    >
      {children}
    </m.section>
  );
}

export function SectionTitle({ index, kicker, children, subtitle }) {
  return (
    <header className="mb-10 max-w-3xl">
      <p className="font-mono text-sm text-accent-300 mb-3">
        {index} / {kicker}
      </p>
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{children}</h2>
      {subtitle && <p className="mt-4 text-gray-400 text-lg">{subtitle}</p>}
    </header>
  );
}

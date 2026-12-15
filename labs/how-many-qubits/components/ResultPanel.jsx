import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { formatBytes, formatGb, stateBytes, USABLE_MEMORY_RATIO, verdictIndex } from "../lib/qubits";

const COUNT_UP_MS = 700;

function useCountUp(target) {
  const [value, setValue] = useState(target);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(target);
      return;
    }
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / COUNT_UP_MS);
      setValue(Math.round(target * (1 - (1 - progress) ** 3)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target]);
  return value;
}

function DoublingStaircase({ qubits, memoryBytes, settings, lng, t }) {
  const rows = [-2, -1, 0, 1, 2].map((offset) => qubits + offset).filter((count) => count > 0);
  const largest = stateBytes(rows.at(-1), settings.precision, settings.method);
  const usable = memoryBytes * USABLE_MEMORY_RATIO;

  return (
    <div className="space-y-2">
      <p className="text-xs uppercase tracking-wider text-slate-400">{t("result.staircase")}</p>
      <ul className="space-y-1.5 font-mono text-xs">
        {rows.map((count) => {
          const bytes = stateBytes(count, settings.precision, settings.method);
          const fits = bytes <= usable;
          return (
            <li key={count} className="grid grid-cols-[3.5rem_1fr_5.5rem] items-center gap-3">
              <span className={count === qubits ? "text-cyan-200 font-bold" : "text-slate-400"}>{count} q</span>
              <span className="h-2.5 rounded-full bg-slate-800 overflow-hidden">
                <span
                  className={`block h-full ${fits ? "bg-cyan-400" : "bg-rose-500"}`}
                  style={{ width: `${Math.max(1.5, (bytes / largest) * 100)}%` }}
                />
              </span>
              <span className={`text-right ${fits ? "text-slate-300" : "text-rose-300"}`}>{formatBytes(bytes, lng)}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function ResultPanel({ ramQubits, vramQubits, settings, namespace }) {
  const { t, i18n } = useTranslation(namespace);
  const lng = i18n.resolvedLanguage;
  const displayed = useCountUp(ramQubits);
  const memoryBytes = settings.ramGb * 2 ** 30;
  const verdicts = t("verdicts", { returnObjects: true });
  const verdict = Array.isArray(verdicts) ? verdicts[verdictIndex(ramQubits)] : null;
  const nextQubitBytes = stateBytes(ramQubits + 1, settings.precision, settings.method) / USABLE_MEMORY_RATIO;

  return (
    <section className="relative overflow-hidden rounded-2xl border border-fuchsia-400/30 bg-gradient-to-br from-slate-950 via-indigo-950/70 to-fuchsia-950/40 p-6 md:p-8">
      <div className="grid gap-8 lg:grid-cols-[auto_1fr] items-center">
        <div className="text-center lg:text-left">
          <p className="text-sm uppercase tracking-wider text-fuchsia-200">{t("result.kicker")}</p>
          <p className="font-mono text-8xl md:text-9xl font-bold bg-gradient-to-br from-cyan-200 to-fuchsia-300 bg-clip-text text-transparent leading-none py-2">
            {displayed}
          </p>
          <p className="text-slate-300 text-lg">{t("result.qubits", { count: ramQubits })}</p>
          {vramQubits > 0 && <p className="mt-2 text-sm text-slate-400">{t("result.vram", { count: vramQubits })}</p>}
        </div>

        <div className="space-y-5">
          {verdict && (
            <div className="space-y-1">
              <h2 className="text-2xl font-bold text-white">{verdict.title}</h2>
              <p className="text-slate-300">{verdict.text}</p>
            </div>
          )}
          <DoublingStaircase qubits={ramQubits} memoryBytes={memoryBytes} settings={settings} lng={lng} t={t} />
          <p className="text-sm text-slate-400">
            {t("result.nextQubit", { bytes: formatBytes(nextQubitBytes, lng), ram: formatGb(settings.ramGb, lng) })}
          </p>
        </div>
      </div>
    </section>
  );
}

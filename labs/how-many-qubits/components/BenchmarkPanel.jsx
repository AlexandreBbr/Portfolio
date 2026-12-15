import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { formatBytes, formatNumber, REFERENCES } from "../lib/qubits";

const STEP_BUDGET_MS = 4000;

function benchmarkCeiling(hardware) {
  if (hardware.isMobile) return 22;
  if (hardware.deviceMemoryGb && hardware.deviceMemoryGb <= 4) return 24;
  return 26;
}

export default function BenchmarkPanel({ hardware, namespace }) {
  const { t, i18n } = useTranslation(namespace);
  const lng = i18n.resolvedLanguage;
  const [steps, setSteps] = useState([]);
  const [status, setStatus] = useState("idle");
  const workerRef = useRef(null);
  const ceiling = benchmarkCeiling(hardware);

  const stop = () => {
    workerRef.current?.terminate();
    workerRef.current = null;
  };

  useEffect(() => stop, []);

  const start = () => {
    stop();
    setSteps([]);
    setStatus("running");
    const worker = new Worker(new URL("../lib/benchmark.worker.js", import.meta.url), { type: "module" });
    workerRef.current = worker;
    worker.onmessage = ({ data }) => {
      if (data.type === "step") setSteps((previous) => [...previous, data]);
      if (data.type === "out-of-memory") setStatus("oom");
      if (data.type === "done") {
        setStatus((current) => (current === "oom" ? current : "done"));
        stop();
      }
    };
    worker.onerror = () => {
      setStatus("error");
      stop();
    };
    worker.postMessage({ maxQubits: ceiling, stepBudgetMs: STEP_BUDGET_MS });
  };

  const cancel = () => {
    stop();
    setStatus("done");
  };

  const last = steps.at(-1);
  const slowestMs = Math.max(1, ...steps.map((step) => step.elapsedMs));

  return (
    <section className="rounded-2xl border border-cyan-400/20 bg-slate-950/70 p-6 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1 max-w-xl">
          <h2 className="text-xl font-semibold text-cyan-200">{t("benchmark.title")}</h2>
          <p className="text-sm text-slate-400">{t("benchmark.text", { max: ceiling })}</p>
        </div>
        {status === "running" ? (
          <button onClick={cancel} className="px-5 py-2 rounded-lg border border-slate-600 text-slate-200 hover:border-cyan-300">
            {t("benchmark.stop")}
          </button>
        ) : (
          <button onClick={start} className="px-5 py-2 rounded-lg bg-cyan-300 text-slate-950 font-semibold hover:bg-cyan-200">
            {steps.length ? t("benchmark.again") : t("benchmark.start")}
          </button>
        )}
      </div>

      {steps.length > 0 && (
        <ol className="space-y-1.5 font-mono text-xs" aria-live="polite">
          {steps.map((step) => (
            <li key={step.qubits} className="grid grid-cols-[3.5rem_1fr_6rem_5rem] items-center gap-3">
              <span className="text-cyan-200">{step.qubits} q</span>
              <span className="h-2 rounded-full bg-slate-800 overflow-hidden">
                <span
                  className="block h-full bg-gradient-to-r from-cyan-400 to-fuchsia-400"
                  style={{ width: `${Math.max(2, (step.elapsedMs / slowestMs) * 100)}%` }}
                />
              </span>
              <span className="text-right text-slate-300">{formatNumber(Math.round(step.elapsedMs * 10) / 10, lng)} ms</span>
              <span className="text-right text-slate-500">{formatBytes(step.bytes, lng)}</span>
            </li>
          ))}
        </ol>
      )}

      {status === "running" && <p className="text-sm text-slate-400">{t("benchmark.running")}</p>}
      {status === "oom" && <p className="text-sm text-amber-300">{t("benchmark.oom")}</p>}
      {status === "error" && <p className="text-sm text-amber-300">{t("benchmark.error")}</p>}
      {status === "done" && last && (
        <p className="text-slate-200">
          {t("benchmark.result", {
            qubits: last.qubits,
            ms: formatNumber(Math.round(last.elapsedMs), lng),
            gateNs: REFERENCES.gateTimeNs,
          })}
          {!last.correct && <span className="block text-amber-300 text-sm mt-1">{t("benchmark.incorrect")}</span>}
        </p>
      )}
    </section>
  );
}

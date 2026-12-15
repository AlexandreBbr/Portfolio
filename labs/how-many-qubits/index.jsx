import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { labNamespace } from "../../src/lab/registry";
import { detectHardware, guessRamGb } from "./lib/detect";
import { GIB, maxQubits } from "./lib/qubits";
import SpecsPanel from "./components/SpecsPanel";
import ResultPanel from "./components/ResultPanel";
import FunFacts from "./components/FunFacts";
import BenchmarkPanel from "./components/BenchmarkPanel";

const NAMESPACE = labNamespace("how-many-qubits");

export default function HowManyQubits() {
  const { t } = useTranslation(NAMESPACE);
  const [hardware, setHardware] = useState(null);
  const [settings, setSettings] = useState({ ramGb: 16, vramGb: 0, precision: "double", method: "state" });

  useEffect(() => {
    let cancelled = false;
    detectHardware().then((detected) => {
      if (cancelled) return;
      setHardware(detected);
      setSettings((current) => ({ ...current, ramGb: guessRamGb(detected) }));
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const ramQubits = useMemo(
    () => maxQubits(settings.ramGb * GIB, settings.precision, settings.method),
    [settings]
  );
  const vramQubits = useMemo(
    () => maxQubits(settings.vramGb * GIB, settings.precision, settings.method),
    [settings]
  );

  if (!hardware) {
    return <p className="py-16 text-center text-slate-400">{t("detecting")}</p>;
  }

  const updateSettings = (patch) => setSettings((current) => ({ ...current, ...patch }));

  return (
    <div className="space-y-8 text-slate-100">
      <p className="text-lg text-slate-300 max-w-3xl">{t("intro")}</p>
      <SpecsPanel hardware={hardware} settings={settings} onChange={updateSettings} namespace={NAMESPACE} />
      <ResultPanel ramQubits={ramQubits} vramQubits={vramQubits} settings={settings} namespace={NAMESPACE} />
      <FunFacts qubits={ramQubits} settings={settings} namespace={NAMESPACE} />
      <BenchmarkPanel hardware={hardware} namespace={NAMESPACE} />
      <p className="text-xs text-slate-500 max-w-3xl">{t("disclaimer")}</p>
    </div>
  );
}

import { useTranslation } from "react-i18next";
import {
  formatBytes,
  formatNumber,
  formatScientific,
  groverIterations,
  REFERENCES,
  shorMaxBits,
  stateBytes,
} from "../lib/qubits";

export default function FunFacts({ qubits, settings, namespace }) {
  const { t, i18n } = useTranslation(namespace);
  const lng = i18n.resolvedLanguage;
  const { precision, method } = settings;
  const shorBits = shorMaxBits(qubits);
  const willowBytes = stateBytes(REFERENCES.willowQubits, precision, "state");
  const supercomputerGap = REFERENCES.supercomputerQubits - qubits;
  const condorDigits = Math.floor(REFERENCES.condorQubits * Math.log10(2)) + 1;

  const facts = [
    {
      key: "grover",
      text: t("facts.grover", {
        items: formatNumber(2 ** qubits, lng),
        iterations: formatNumber(groverIterations(qubits), lng),
      }),
    },
    shorBits > 1 && {
      key: "shor",
      text: t("facts.shor", { bits: shorBits, max: formatNumber(2 ** shorBits - 1, lng) }),
    },
    supercomputerGap > 0
      ? {
          key: "supercomputer",
          text: t("facts.supercomputer", {
            reference: REFERENCES.supercomputerQubits,
            gap: supercomputerGap,
            factor: formatNumber(2 ** (method === "density" ? 2 * supercomputerGap : supercomputerGap), lng),
          }),
        }
      : { key: "supercomputer", text: t("facts.beyondSupercomputer", { reference: REFERENCES.supercomputerQubits }) },
    {
      key: "willow",
      text: t("facts.willow", {
        qubits: REFERENCES.willowQubits,
        bytes: formatBytes(willowBytes, lng),
        times: formatScientific(willowBytes / REFERENCES.globalDataBytes, lng),
      }),
    },
    { key: "condor", text: t("facts.condor", { qubits: formatNumber(REFERENCES.condorQubits, lng), digits: condorDigits }) },
  ].filter(Boolean);

  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold text-cyan-200">{t("facts.title")}</h2>
      <ul className="grid gap-4 md:grid-cols-2">
        {facts.map((fact) => (
          <li key={fact.key} className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
            <p className="text-xs uppercase tracking-wider text-fuchsia-300 mb-2">{t(`facts.labels.${fact.key}`)}</p>
            <p className="text-slate-300">{fact.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

import { useTranslation } from "react-i18next";
import { Cpu, MemoryStick, MonitorSmartphone } from "lucide-react";
import { isDeviceMemoryCapped } from "../lib/detect";
import { formatGb } from "../lib/qubits";

const RAM_PRESETS = [4, 8, 16, 32, 64, 128];
const VRAM_PRESETS = [0, 4, 8, 12, 16, 24];

function Segmented({ label, options, value, onChange }) {
  return (
    <fieldset className="space-y-2">
      <legend className="text-xs uppercase tracking-wider text-slate-400">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            aria-pressed={value === option.value}
            className={`px-3 py-1.5 rounded-lg text-sm font-mono border transition-colors ${
              value === option.value
                ? "bg-cyan-300 border-cyan-300 text-slate-950"
                : "border-slate-700 text-slate-300 hover:border-cyan-300/70"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

function Spec({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <Icon size={18} className="mt-0.5 text-cyan-300 shrink-0" aria-hidden="true" />
      <div>
        <p className="text-xs uppercase tracking-wider text-slate-500">{label}</p>
        <p className="text-slate-200 break-words">{value}</p>
      </div>
    </div>
  );
}

export default function SpecsPanel({ hardware, settings, onChange, namespace }) {
  const { t, i18n } = useTranslation(namespace);
  const unknown = t("specs.unknown");
  const gb = (value) => formatGb(value, i18n.resolvedLanguage);

  const reportedRam = hardware.deviceMemoryGb
    ? isDeviceMemoryCapped(hardware)
      ? t("specs.ramCapped", { value: hardware.deviceMemoryGb })
      : gb(hardware.deviceMemoryGb)
    : unknown;

  return (
    <section className="rounded-2xl border border-cyan-400/20 bg-slate-950/70 p-6 space-y-6">
      <h2 className="text-xl font-semibold text-cyan-200">{t("specs.title")}</h2>

      <div className="grid gap-4 sm:grid-cols-3">
        <Spec icon={Cpu} label={t("specs.threads")} value={hardware.threads ?? unknown} />
        <Spec icon={MemoryStick} label={t("specs.ramReported")} value={reportedRam} />
        <Spec
          icon={MonitorSmartphone}
          label={t("specs.gpu")}
          value={`${hardware.gpuName ?? unknown}${hardware.webgpu.supported ? " · WebGPU" : ""}`}
        />
      </div>

      <p className="text-sm text-slate-400">{t("specs.privacy")}</p>

      <div className="grid gap-6 md:grid-cols-2">
        <Segmented
          label={t("specs.ramInput")}
          value={settings.ramGb}
          onChange={(ramGb) => onChange({ ramGb })}
          options={RAM_PRESETS.map((value) => ({ value, label: gb(value) }))}
        />
        <Segmented
          label={t("specs.vramInput")}
          value={settings.vramGb}
          onChange={(vramGb) => onChange({ vramGb })}
          options={VRAM_PRESETS.map((value) => ({ value, label: value ? gb(value) : t("specs.none") }))}
        />
        <Segmented
          label={t("specs.precision")}
          value={settings.precision}
          onChange={(precision) => onChange({ precision })}
          options={[
            { value: "single", label: t("specs.single") },
            { value: "double", label: t("specs.double") },
          ]}
        />
        <Segmented
          label={t("specs.method")}
          value={settings.method}
          onChange={(method) => onChange({ method })}
          options={[
            { value: "state", label: t("specs.stateVector") },
            { value: "density", label: t("specs.densityMatrix") },
          ]}
        />
      </div>
    </section>
  );
}

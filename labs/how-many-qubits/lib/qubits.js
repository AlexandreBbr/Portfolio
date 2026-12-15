export const BYTES_PER_AMPLITUDE = { single: 8, double: 16 };

// The OS, the browser and the simulator itself need room too.
export const USABLE_MEMORY_RATIO = 0.75;

export const GIB = 2 ** 30;

export const VERDICT_TIERS = [20, 26, 29, 32, 36, Infinity];

export const REFERENCES = {
  supercomputerQubits: 45,
  willowQubits: 105,
  condorQubits: 1121,
  globalDataBytes: 175e21,
  gateTimeNs: 30,
};

const amplitudeExponent = (qubits, method) => (method === "density" ? 2 * qubits : qubits);

export function maxQubits(memoryBytes, precision, method) {
  if (!memoryBytes || memoryBytes <= 0) return 0;
  const usable = memoryBytes * USABLE_MEMORY_RATIO;
  const exponent = Math.floor(Math.log2(usable / BYTES_PER_AMPLITUDE[precision]));
  return Math.max(0, method === "density" ? Math.floor(exponent / 2) : exponent);
}

export const stateBytes = (qubits, precision, method) =>
  2 ** amplitudeExponent(qubits, method) * BYTES_PER_AMPLITUDE[precision];

export const verdictIndex = (qubits) => VERDICT_TIERS.findIndex((limit) => qubits <= limit);

export const groverIterations = (qubits) => Math.floor((Math.PI / 4) * Math.sqrt(2 ** qubits));

// Beauregard's circuit factors an n-bit number with 2n + 3 qubits.
export const shorMaxBits = (qubits) => Math.max(0, Math.floor((qubits - 3) / 2));

const UNITS = {
  en: ["B", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"],
  fr: ["o", "Ko", "Mo", "Go", "To", "Po", "Eo", "Zo", "Yo"],
};

const unitsFor = (lng) => UNITS[lng] ?? UNITS.en;

export const formatGb = (value, lng) => `${value} ${unitsFor(lng)[3]}`;

export function formatBytes(bytes, lng) {
  const units = unitsFor(lng);
  const unitIndex = Math.min(units.length - 1, Math.max(0, Math.floor(Math.log(bytes) / Math.log(1024))));
  const value = bytes / 1024 ** unitIndex;
  if (value >= 10000) return `${formatScientific(bytes, lng)} ${units[0]}`;
  return `${new Intl.NumberFormat(lng, { maximumFractionDigits: value < 10 ? 1 : 0 }).format(value)} ${units[unitIndex]}`;
}

const SUPERSCRIPT_DIGITS = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const toSuperscript = (number) => String(number).replace(/\d/g, (digit) => SUPERSCRIPT_DIGITS[digit]);

export function formatScientific(value, lng) {
  const exponent = Math.floor(Math.log10(value));
  const mantissa = value / 10 ** exponent;
  return `${new Intl.NumberFormat(lng, { maximumFractionDigits: 1 }).format(mantissa)} × 10${toSuperscript(exponent)}`;
}

export const formatNumber = (value, lng) => new Intl.NumberFormat(lng).format(value);

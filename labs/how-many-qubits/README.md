# How many qubits can your PC simulate?

Route: `/lab/how-many-qubits` · category `tools` · status `live` · lives in this repo (small, pure JS).

## What it does

1. Detects hardware in the browser (`lib/detect.js`): CPU threads, `navigator.deviceMemory` (rounded, capped at 8 or 32 GB), GPU name through WebGL, WebGPU support. Nothing leaves the browser.
2. The visitor adjusts RAM, VRAM, precision (complex64 / complex128) and method (state vector / density matrix).
3. `lib/qubits.js` computes the max qubits: `floor(log2(0.75 * memory / bytesPerAmplitude))`, halved for a density matrix.
4. Funny verdict per tier (`VERDICT_TIERS`, texts in `locales/*.json` > `verdicts`) and fun facts (Grover, Shor, supercomputers, Google Willow, IBM Condor).
5. Real benchmark in `lib/benchmark.worker.js`: Hadamard on every qubit, complex64, from 10 qubits up to 26 (24 if 4 GB or less, 22 on mobile). Stops when a step exceeds 4 s.

## Files

| File | Role |
|---|---|
| `index.jsx` | State and layout |
| `components/SpecsPanel.jsx` | Detected specs and settings |
| `components/ResultPanel.jsx` | Big number, verdict, doubling staircase |
| `components/FunFacts.jsx` | "What is that good for?" cards |
| `components/BenchmarkPanel.jsx` | Worker lifecycle and results |

## Visual identity

Own style: slate background, cyan and fuchsia gradients, monospace numbers. No custom font.

## Performance

- Benchmark runs in a Web Worker: page stayed at 75 fps during the run (RTX 2060 desktop, 32 GB).
- 26 qubits (512 MB) took about 1.8 to 3.8 s for one Hadamard layer on that machine.
- Experiment chunk: a few KB gzip, worker 0.7 KB.

## Facts used

Willow 105 qubits (Google, 2024), Condor 1,121 qubits (IBM, 2023), largest classical simulations about 45 qubits, global data about 175 ZB (IDC 2025 estimate), Shor with 2n + 3 qubits (Beauregard), gate time about 30 ns.

## Next ideas

- Measure the real memory ceiling of the tab (allocate until failure) instead of capping.
- WebGPU benchmark to compare GPU and CPU.
- Thumbnail for the lab card.

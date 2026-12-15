const FIRST_QUBITS = 10;

// Interleaved complex64 state: [re0, im0, re1, im1, ...].
function applyHadamard(state, qubit) {
  const amplitudeCount = state.length >> 1;
  const stride = 1 << qubit;
  const block = stride << 1;
  for (let base = 0; base < amplitudeCount; base += block) {
    for (let i = base; i < base + stride; i++) {
      const a = i << 1;
      const b = (i + stride) << 1;
      const ar = state[a];
      const ai = state[a + 1];
      const br = state[b];
      const bi = state[b + 1];
      state[a] = (ar + br) * Math.SQRT1_2;
      state[a + 1] = (ai + bi) * Math.SQRT1_2;
      state[b] = (ar - br) * Math.SQRT1_2;
      state[b + 1] = (ai - bi) * Math.SQRT1_2;
    }
  }
}

self.onmessage = ({ data: { maxQubits, stepBudgetMs } }) => {
  for (let qubits = FIRST_QUBITS; qubits <= maxQubits; qubits++) {
    let state;
    try {
      state = new Float32Array(2 ** (qubits + 1));
    } catch {
      self.postMessage({ type: "out-of-memory", qubits });
      break;
    }
    state[0] = 1;
    const start = performance.now();
    for (let qubit = 0; qubit < qubits; qubit++) applyHadamard(state, qubit);
    const elapsedMs = performance.now() - start;
    const expected = 2 ** (-qubits / 2);
    const correct = Math.abs(state[0] - expected) < 1e-3 && Math.abs(state[state.length - 2] - expected) < 1e-3;
    self.postMessage({ type: "step", qubits, elapsedMs, bytes: state.byteLength, correct });
    if (elapsedMs > stepBudgetMs) break;
  }
  self.postMessage({ type: "done" });
};

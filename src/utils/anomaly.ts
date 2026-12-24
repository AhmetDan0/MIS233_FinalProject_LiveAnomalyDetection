export function detectAnomalies(values: number[], windowSize: number, sigma: number): boolean[] {
  return values.map((value, i) => {
    if (i < windowSize) {
      return false;
    }

    const window = values.slice(i - windowSize, i);
    const mean = window.reduce((sum, v) => sum + v, 0) / window.length;
    const variance = window.reduce((sum, v) => sum + (v - mean) ** 2, 0) / window.length;
    const std = Math.sqrt(variance);

    if (std === 0) {
      return false;
    }
    return Math.abs(value - mean) / std > sigma;
  });
}

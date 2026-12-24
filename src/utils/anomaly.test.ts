import { detectAnomalies } from './anomaly';

describe('detectAnomalies', () => {
  it('marks a clear spike as anomalous', () => {
    const values = [10, 11, 10, 12, 9, 11, 10, 12, 9, 11, 50, 10, 11];
    const flags = detectAnomalies(values, 10, 2);
    expect(flags[10]).toBe(true);
  });

  it('marks nothing for a flat series', () => {
    const flags = detectAnomalies(Array(20).fill(10), 10, 2);
    expect(flags.every((f) => f === false)).toBe(true);
  });

  it('never marks points inside the first window', () => {
    const values = [100, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1];
    const flags = detectAnomalies(values, 10, 2);
    expect(flags.slice(0, 10).every((f) => f === false)).toBe(true);
  });

  it('returns one flag per input value', () => {
    const values = [1, 2, 3, 4, 5];
    expect(detectAnomalies(values, 2, 2)).toHaveLength(values.length);
  });
});

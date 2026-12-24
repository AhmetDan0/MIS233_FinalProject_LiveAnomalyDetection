import { nearestPointIndex, PixelPoint } from './series';

describe('nearestPointIndex', () => {
  const points: PixelPoint[] = [
    { x: 0, y: 0 },
    { x: 50, y: 10 },
    { x: 100, y: 20 },
  ];

  it('returns the index of the closest point to the given x', () => {
    expect(nearestPointIndex(points, 48)).toBe(1);
    expect(nearestPointIndex(points, 5)).toBe(0);
    expect(nearestPointIndex(points, 500)).toBe(2);
  });

  it('returns undefined when there are no points', () => {
    expect(nearestPointIndex([], 10)).toBeUndefined();
  });
});

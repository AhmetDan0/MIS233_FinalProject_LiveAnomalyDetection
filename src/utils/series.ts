import { DataFrame, FieldType } from '@grafana/data';

export interface ChartSeries {
  name: string;
  times: number[];
  values: number[];
}

export interface PixelPoint {
  x: number;
  y: number;
}

export function getChartSeries(series: DataFrame[]): ChartSeries | undefined {
  for (const frame of series) {
    const timeField = frame.fields.find((field) => field.type === FieldType.time);
    const valueField = frame.fields.find((field) => field.type === FieldType.number);
    if (!timeField || !valueField) {
      continue;
    }

    const times = Array.from(timeField.values, Number);
    const values = Array.from(valueField.values, Number);
    if (times.length === 0) {
      continue;
    }

    return { name: valueField.name, times, values };
  }
  return undefined;
}

export function nearestPointIndex(points: PixelPoint[], x: number): number | undefined {
  if (points.length === 0) {
    return undefined;
  }

  let best = 0;
  let bestDistance = Infinity;
  points.forEach((point, i) => {
    const distance = Math.abs(point.x - x);
    if (distance < bestDistance) {
      bestDistance = distance;
      best = i;
    }
  });
  return best;
}

export function toPixelPoints(
  chart: ChartSeries,
  width: number,
  height: number,
  padding = 20
): PixelPoint[] {
  const { times, values } = chart;
  const minT = times[0];
  const maxT = times[times.length - 1];
  const minV = Math.min(...values);
  const maxV = Math.max(...values);

  const innerWidth = width - padding * 2;
  const innerHeight = height - padding * 2;

  return times.map((t, i) => ({
    x: maxT === minT ? padding : padding + ((t - minT) / (maxT - minT)) * innerWidth,
    y:
      maxV === minV
        ? padding + innerHeight / 2
        : padding + (1 - (values[i] - minV) / (maxV - minV)) * innerHeight,
  }));
}

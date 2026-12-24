import React, { useState } from 'react';
import { PanelProps } from '@grafana/data';
import { SimpleOptions } from 'types';
import { css, cx } from '@emotion/css';
import { useStyles2 } from '@grafana/ui';
import { PanelDataErrorView } from '@grafana/runtime';
import { ChartSeries, getChartSeries, nearestPointIndex, toPixelPoints } from 'utils/series';
import { detectAnomalies } from 'utils/anomaly';
import { useLiveSeries } from 'utils/useLiveSeries';

interface Props extends PanelProps<SimpleOptions> {}

const ANOMALY_WINDOW = 10;
const COMPACT_WIDTH = 320;

const getStyles = () => {
  return {
    wrapper: css`
      font-family: Open Sans;
      position: relative;
    `,
    svg: css`
      position: absolute;
      top: 0;
      left: 0;
    `,
    textBox: css`
      position: absolute;
      bottom: 0;
      left: 0;
      padding: 10px;
    `,
  };
};

export const SimplePanel: React.FC<Props> = ({ options, data, width, height, fieldConfig, id }) => {
  const styles = useStyles2(getStyles);
  const live = useLiveSeries(options.liveUrl, options.enableLive);
  const [hoverIndex, setHoverIndex] = useState<number | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState<number | undefined>(undefined);

  const queryChart = getChartSeries(data.series);

  if (!options.enableLive && !queryChart) {
    return <PanelDataErrorView fieldConfig={fieldConfig} panelId={id} data={data} />;
  }

  const chart: ChartSeries | undefined = options.enableLive
    ? live.points.length > 0
      ? {
          name: 'live',
          times: live.points.map((p) => p.time),
          values: live.points.map((p) => p.value),
        }
      : undefined
    : queryChart;

  const points = chart ? toPixelPoints(chart, width, height) : [];
  const anomalyFlags = chart ? detectAnomalies(chart.values, ANOMALY_WINDOW, options.anomalySigma) : [];
  const selectedIndex =
    chart && selectedTime !== undefined ? chart.times.indexOf(selectedTime) : -1;
  const hasSelection = selectedIndex >= 0 && points[selectedIndex] !== undefined;
  const compact = width < COMPACT_WIDTH;

  const describe = (index: number) =>
    chart ? `${chart.values[index]} at ${new Date(chart.times[index]).toLocaleTimeString()}` : '';

  return (
    <div
      className={cx(
        styles.wrapper,
        css`
          width: ${width}px;
          height: ${height}px;
        `
      )}
    >
      <svg
        className={styles.svg}
        width={width}
        height={height}
        xmlns="http://www.w3.org/2000/svg"
        onMouseMove={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          setHoverIndex(nearestPointIndex(points, event.clientX - rect.left));
        }}
        onMouseLeave={() => setHoverIndex(undefined)}
        onClick={() => setSelectedTime(hoverIndex !== undefined && chart ? chart.times[hoverIndex] : undefined)}
      >
        {chart && (
          <polyline
            data-testid="simple-panel-chart"
            points={points.map((p) => `${p.x},${p.y}`).join(' ')}
            fill="none"
            stroke={options.lineColor}
            strokeWidth={options.lineWidth}
          />
        )}
        <g data-testid="simple-panel-anomalies">
          {points.map((p, i) =>
            anomalyFlags[i] ? <circle key={i} cx={p.x} cy={p.y} r={5} fill="red" /> : null
          )}
        </g>
        {hoverIndex !== undefined && points[hoverIndex] && (
          <g data-testid="simple-panel-hover">
            <line
              x1={points[hoverIndex].x}
              x2={points[hoverIndex].x}
              y1={0}
              y2={height}
              stroke="gray"
              strokeDasharray="4 4"
            />
            <circle cx={points[hoverIndex].x} cy={points[hoverIndex].y} r={4} fill={options.lineColor} />
            <text x={points[hoverIndex].x + 8} y={points[hoverIndex].y - 8} fontSize={12} fill="#FF9830">
              {describe(hoverIndex)}
            </text>
          </g>
        )}
        {hasSelection && (
          <circle
            data-testid="simple-panel-selected"
            cx={points[selectedIndex].x}
            cy={points[selectedIndex].y}
            r={7}
            fill="none"
            stroke="black"
            strokeWidth={2}
          />
        )}
      </svg>

      <div className={styles.textBox} style={{ fontSize: compact ? 11 : 14 }}>
        {options.showSeriesCount && (
          <div data-testid="simple-panel-series-counter">Number of series: {data.series.length}</div>
        )}
        {options.enableLive && <div data-testid="simple-panel-live-status">Live: {live.status}</div>}
        {hasSelection && chart && (
          <div data-testid="simple-panel-selected-info">Selected: {describe(selectedIndex)}</div>
        )}
        <div>Developed by Ahmet Danişmant</div>
        {!compact && <div>Text option value: {options.text}</div>}
      </div>
    </div>
  );
};

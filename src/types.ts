type SeriesSize = 'sm' | 'md' | 'lg';

export interface SimpleOptions {
  text: string;
  showSeriesCount: boolean;
  seriesCountSize: SeriesSize;
  lineColor: string;
  lineWidth: number;
  anomalySigma: number;
  enableLive: boolean;
  liveUrl: string;
}

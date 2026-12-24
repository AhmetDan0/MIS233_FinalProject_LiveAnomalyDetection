import { PanelPlugin } from '@grafana/data';
import { SimpleOptions } from './types';
import { SimplePanel } from './components/SimplePanel';

export const plugin = new PanelPlugin<SimpleOptions>(SimplePanel).setPanelOptions((builder) => {
  return builder
    .addTextInput({
      path: 'text',
      name: 'Simple text option',
      description: 'Description of panel option',
      defaultValue: 'Default value of text input option',
    })
    .addBooleanSwitch({
      path: 'showSeriesCount',
      name: 'Show series counter',
      defaultValue: false,
    })
    .addRadio({
      path: 'seriesCountSize',
      defaultValue: 'sm',
      name: 'Series counter size',
      settings: {
        options: [
          {
            value: 'sm',
            label: 'Small',
          },
          {
            value: 'md',
            label: 'Medium',
          },
          {
            value: 'lg',
            label: 'Large',
          },
        ],
      },
      showIf: (config) => config.showSeriesCount,
    })
    .addColorPicker({
      path: 'lineColor',
      name: 'Line color',
      defaultValue: '#0074D9',
    })
    .addSliderInput({
      path: 'lineWidth',
      name: 'Line width',
      defaultValue: 2,
      settings: {
        min: 1,
        max: 10,
        step: 1,
      },
    })
    .addSliderInput({
      path: 'anomalySigma',
      name: 'Anomaly sensitivity (sigma)',
      description: 'Points further than this many standard deviations from the recent average are marked.',
      defaultValue: 2,
      settings: {
        min: 1,
        max: 5,
        step: 0.5,
      },
    })
    .addBooleanSwitch({
      path: 'enableLive',
      name: 'Use live WebSocket data',
      defaultValue: false,
    })
    .addTextInput({
      path: 'liveUrl',
      name: 'WebSocket URL',
      defaultValue: 'ws://localhost:8765',
      showIf: (config) => config.enableLive,
    });
});

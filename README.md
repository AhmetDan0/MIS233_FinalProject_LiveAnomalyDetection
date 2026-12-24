# MIS 233 Final Project: Live Anomaly Detection Panel 

Developed by Ahmet Danişmant (student no: 2026502012)


This project is a Grafana panel plugin showing live data and detecting statistical anomalies with extra customizing settings.

## Screenshot And Demo Video

Screenshot: ![Live Anomaly Detection Panel in Grafana](docs/screenshot.png)

YouTube Link for demo video: https://youtu.be/N35wBIMc3fk

## Features

### Real data drawing:

The panel reads time field and numeric field from Grafana query result and draws them as a line chart. Any data source with time-series works.

### Panel settings: 

Line color: Allows to change color of the line.

Line width: May be arranged 1 to 10 px.

Anomaly sensitivity (sigma): Degree of deviation in terms of standard deviation from recent average for a point to be marked. (from 1 to 5)

Using live webSocket data: Switches between live data and query data.

WebSocket URL: the stream address of data.

### Client-Side Anomaly Detection and Marking:

Each point is compared with the mean and standard deviation of the last 10 points using z-score and those deviating more than deviation sensitivity value are marked as red dots.

### Live Data Over WebSocket Reconnection: 

When live mode is on, the panel connects to the WebSocket URL, adds incoming values to the rolling windows which showing last 200 points. The panel also shows the state of connection (open, connecting, closed) and if the connection drops, it tries again to connect every 3 seconds.

### Interaction:

When mouse moves over the line, the time and value numbers appear on the relevant point. 

Any point may be selected by clicking on it. A ring is put around it and the selected point's time and value is written below the chart. The point is fixed by timestamp, so it stays on the same place on the line as new data coming.  

### Responsive Layout:

Below 320 px of width, the text becomes smaller and "Text option value" sentence line is hidden. The developer name is always shown.

## Bonuses Applied

### Panel ops:

real query data rendering, four panel customization settings (line color, line width, anomaly sensitivity, live mode/URL), hover and click interaction, and responsive layout.

### AI:

Client-side anomaly detection runs in the browser on the data the panel receives from Grafana. It is a statistical z-score method, not a language model or machine learning model.

### Websocket:

Live data from a WebSocket stream with automatic reconnection.

### Tests:

Unit tests for anomaly detection, nearest-point search and the series helpers. Details are in the Tests section.

### Documentation:

Screenshot, demo video and this README with details about the project like tests and run steps.

### Github Repository:

https://github.com/AhmetDan0/MIS233_FinalProject_LiveAnomalyDetection

### YouTube Demo Video:

https://youtu.be/N35wBIMc3fk

## Requirements

- Node 24.5 or higher (nvm recommended)
- Docker Desktop (WSL integration activated)
- Ubuntu 22.04 (WSL2)

## Install and Operation

### Install Dependencies and Build the Plugin (run inside Ubuntu/WSL):

```bash
npm install
npm run build
```

### Start Grafana with Docker:

```bash
npm run server
```

Grafana runs at http://localhost:3000.

### Start the Mock WebSocket Server In A Separate Terminal (needed for live mode): 

```bash
node mock-server/server.js
```

It sends one data per second on ws://localhost:8765, with sometimes spikes of about ±40.

### Grafana Adding Panel: 

 Grafana -> Dashboards -> New dashboard -> Add  Visualization -> Live Anomaly Detection Panel

### Using Features:
 
 To customize line: 
 
 Edit panel -> Line color / Line width / Anomaly Sensitivity

 For query data:

 Edit panel -> scenario -> Random Walk or CSV Metric Values

 For live data:

 Edit panel -> Use live WebSocket data

## Tests

npm run test:ci

The unit tests are in src/utils/:

anomaly.test.ts: detects a spike, doesn't mark points in a flat series and returns one flag per value.

series.test.ts: checks that the nearest point index is found correctly and that an empty list returns undefined.

End-to-end tests use Playwright (npm run e2e) and require the Grafana container from npm run server to be running. 

## Project Structure

ad-liveanomalydetection-panel/
├── src/
│   ├── module.ts              # Panel registration and option editor
│   ├── types.ts               # Panel option types
│   ├── components/
│   │   └── SimplePanel.tsx    # Panel UI: chart, anomalies, hover, click
│   └── utils/
│       ├── series.ts          # Reads Grafana data, converts values to pixels
│       ├── anomaly.ts         # Z-score anomaly detection
│       ├── useLiveSeries.ts   # WebSocket hook with reconnection
│       └── *.test.ts          # Unit tests
├── mock-server/
│   └── server.js              # Mock WebSocket data stream
├── provisioning/              # Grafana datasource and sample dashboard
├── tests/                     # Playwright end-to-end tests
├── docs/
│   └── screenshot.png         # Screenshot used in this README
└── .config/                   # Grafana plugin tooling (managed, not edited)

## Design

### Why a panel plugin

A panel plugin adds a new visualization to any dashboard and works with any data source that any Grafana supports, so the focus stays on visualization and interaction rather than data access.

### Why z-score

The detection run completely in the browser, it doesn't need extra service or dependency, and its result is understandable: if a point is away from average of the last 10 points by more than sigma standard deviation, then this point is marked.

### Why WebSocket

Grafana's query model refreshes data on a schedule. A WebSocket connection sends each value as it is generated, which is what live monitoring needs. The panel keeps only the last 200 points so memory use become efficient.

### Why selection by timestamp

In live mode the data window shifts every second, so the selected point would become a different point after a second. Storing the timestamp of the selected point keep the point on the same value.







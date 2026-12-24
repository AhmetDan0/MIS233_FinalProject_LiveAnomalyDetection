# MIS 233 Final Project: Live Anomaly Detection Panel Ahmet Danişmant 2026502012


This project is a Grafana panel plugin showing live data and detecting statistical anomalies with extra custimizing settings.

## Screenshot And Demo Video

Screenshot: ![Live Anomaly Detection Panel in Grafana](docs/screenshot.png)

YouTube Link for demo video: https://youtu.be/N35wBIMc3fk

## Features

Real data drawing:

Panel settings: 

In the panel, line color, line witdh, anomaly sensitivity may be customized. Live data and Websocket URL settings may also be switched.

Client-Side Anomaly Detection and Marking:

Live Data by WebSocket and Reconnecting:

Interaction and Order in Low Scale: 

When mouse move over the line, the time and value numbers appear on the relevant point. And any point can be selected by clicking on it.

## Bonuses Applied

Panel ops:

AI:

 In the project, instead of AI, a statistical approach is used.

Websocket:

Tests:

Documentation:

Github Repository: https://github.com/AhmetDan0/MIS233_FinalProject_LiveAnomalyDetection

YouTube: https://youtu.be/N35wBIMc3fk

## Requirements

-Node 24.5 or higher (nvm recommended)
-Docker Desktop (WSL entegration activated)
-Ubuntu 22.04 (WSL2)

## Install and Operation

npm install

npm run build

npm run server (Grafana, by docker)

Mock WebSocket server: node mock-server/server.js

Garafana adding panel: 
 
 Grafana -> Dashboards -> New dashboard -> Edit panel -> Visaulization -> Live Anomaly Detection Panel

Using features:
 
 Edit panel -> Line color / Line width / Anomaly Sentivity

## Tests

## Project Structure

## Design









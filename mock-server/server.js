const { WebSocketServer } = require('ws');

const PORT = 8765;
const INTERVAL_MS = 1000;
const SPIKE_PROBABILITY = 0.05;

const wss = new WebSocketServer({ port: PORT });

let level = 50;

function nextValue() {
  level += (Math.random() - 0.5) * 4;
  level = Math.min(90, Math.max(10, level));
  if (Math.random() < SPIKE_PROBABILITY) {
    return level + (Math.random() > 0.5 ? 40 : -40);
  }
  return level;
}

wss.on('connection', (socket) => {
  console.log('client connected');

  const timer = setInterval(() => {
    if (socket.readyState !== socket.OPEN) {
      return;
    }
    socket.send(
      JSON.stringify({
        type: 'update',
        value: Number(nextValue().toFixed(2)),
        timestamp: Date.now(),
      })
    );
  }, INTERVAL_MS);

  socket.on('close', () => {
    clearInterval(timer);
    console.log('client disconnected');
  });
});

console.log(`Mock live stream running on ws://localhost:${PORT}`);

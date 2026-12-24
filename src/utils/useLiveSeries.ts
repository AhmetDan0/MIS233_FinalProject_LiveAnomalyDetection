import { useEffect, useState } from 'react';

export interface LivePoint {
  time: number;
  value: number;
}

export type LiveStatus = 'off' | 'connecting' | 'open' | 'closed';

const RECONNECT_DELAY_MS = 3000;

export function useLiveSeries(
  url: string,
  enabled: boolean,
  maxPoints = 200
): { points: LivePoint[]; status: LiveStatus } {
  const [points, setPoints] = useState<LivePoint[]>([]);
  const [status, setStatus] = useState<LiveStatus>('off');

  useEffect(() => {
    if (!enabled) {
      return;
    }

    let socket: WebSocket | undefined;
    let retryTimer: ReturnType<typeof setTimeout> | undefined;
    let disposed = false;

    const connect = () => {
      setStatus('connecting');
      socket = new WebSocket(url);

      socket.onopen = () => setStatus('open');

      socket.onmessage = (event) => {
        try {
          const message = JSON.parse(event.data as string);
          if (message.type === 'update' && typeof message.value === 'number') {
            const point = { time: message.timestamp ?? Date.now(), value: message.value };
            setPoints((prev) => [...prev, point].slice(-maxPoints));
          }
        } catch {
          // ignore malformed messages
        }
      };

      socket.onclose = () => {
        setStatus('closed');
        if (!disposed) {
          retryTimer = setTimeout(connect, RECONNECT_DELAY_MS);
        }
      };
    };

    connect();

    return () => {
      disposed = true;
      clearTimeout(retryTimer);
      socket?.close();
    };
  }, [url, enabled, maxPoints]);

  return { points, status: enabled ? status : 'off' };
}

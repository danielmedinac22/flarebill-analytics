import type { AnyEvent } from '../events';

export interface Sink {
  write(event: AnyEvent): void;
}

function pad(n: number, width = 2): string {
  return n.toString().padStart(width, '0');
}

function formatNow(): string {
  const d = new Date();
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(
    d.getMinutes(),
  )}:${pad(d.getSeconds())}`;
}

export const consoleSink: Sink = {
  write(event) {
    const line = `[analytics ${formatNow()}] ${event.type} env=${event.context.env} src=${event.context.source}`;
    // eslint-disable-next-line no-console
    console.log(line, JSON.stringify(event.payload));
  },
};

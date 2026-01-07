import type { Sink } from './console';

export const noopSink: Sink = {
  write(_event) {
    // intentionally empty: used in unit tests where side effects are unwanted
    return;
  },
};

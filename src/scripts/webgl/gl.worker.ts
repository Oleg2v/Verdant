/**
 * Thermal plate renderer entry. As a worker (the normal path) it draws on the transferred
 * OffscreenCanvas, keeping shader compilation and draw calls off the main thread. When mount.ts
 * has to fall back, it imports this same file on the main thread, where it only exposes the factory.
 */
import plate, { type Msg } from './plate';

if (typeof document === 'undefined') {
  const run = plate((ok) => postMessage(ok));
  addEventListener('message', (e: MessageEvent<Msg>) => run(e.data));
} else {
  (window as unknown as { thermalPlate: typeof plate }).thermalPlate = plate;
}

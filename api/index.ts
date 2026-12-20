import type { IncomingMessage, ServerResponse } from 'http';

let cachedApp: ((req: IncomingMessage, res: ServerResponse) => unknown) | null = null;

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  if (!cachedApp) {
    const mod = await import('../server/dist/app.js');
    cachedApp = mod.createApp();
  }
  return cachedApp(req, res);
}

import Fastify from 'fastify';
import { talks } from './data/talks.js';

export function buildApp() {
  const app = Fastify();

  app.get('/health', async () => ({ status: 'ok' }));

  app.get('/talks', async (request, reply) => {
    const { limit, offset } = request.query as { limit?: string; offset?: string };

    const parse = (raw: string | undefined, name: string) => {
      if (raw === undefined) return undefined;
      const value = Number(raw);
      if (!Number.isInteger(value) || value < 0) {
        reply.code(400).send({ error: `${name} must be a non-negative integer` });
        return null;
      }
      return value;
    };

    const parsedOffset = parse(offset, 'offset');
    if (parsedOffset === null) return reply;
    const parsedLimit = parse(limit, 'limit');
    if (parsedLimit === null) return reply;

    const from = parsedOffset ?? 0;
    const to = parsedLimit === undefined ? undefined : from + parsedLimit;
    return talks.slice(from, to);
  });

  app.get('/talks/:id', async (request, reply) => {
    const { id } = request.params as { id: string };
    const talk = talks.find((t) => t.id === id);
    if (!talk) {
      return reply.code(404).send({ error: 'talk not found' });
    }
    return talk;
  });

  return app;
}

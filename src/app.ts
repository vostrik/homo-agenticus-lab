import Fastify from 'fastify';
import { talks } from './data/talks.js';

/**
 * Разбирает необязательный целочисленный параметр запроса.
 * Возвращает `undefined`, если параметр не передан, и `null`, если он некорректен.
 */
function parseNonNegativeInt(value: string | undefined, min: number): number | null | undefined {
  if (value === undefined) {
    return undefined;
  }
  if (!/^\d+$/.test(value)) {
    return null;
  }
  const parsed = Number(value);
  return parsed >= min ? parsed : null;
}

export function buildApp() {
  const app = Fastify();

  app.get('/health', async () => ({ status: 'ok' }));

  app.get('/talks', async (request, reply) => {
    const query = request.query as { limit?: string; offset?: string };

    const limit = parseNonNegativeInt(query.limit, 1);
    if (limit === null) {
      return reply.code(400).send({ error: 'limit must be a positive integer' });
    }

    const offset = parseNonNegativeInt(query.offset, 0);
    if (offset === null) {
      return reply.code(400).send({ error: 'offset must be a non-negative integer' });
    }

    const start = offset ?? 0;
    return limit === undefined ? talks.slice(start) : talks.slice(start, start + limit);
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

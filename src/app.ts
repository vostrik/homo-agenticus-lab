import Fastify from 'fastify';
import { talks } from './data/talks.js';

export function buildApp() {
  const app = Fastify();

  app.get('/health', async () => ({ status: 'ok' }));

  app.get('/talks', async () => talks);

  app.get('/talks/:id', async (request, reply) => {
    const { id } = request.params as { id: string };
    const talk = talks.find((t) => t.id === id);
    if (!talk) {
      return reply.code(404).send({ error: 'talk not found' });
    }
    return talk;
  });

  app.post('/talks/validate-batch', async (request, reply) => {
    const items = (request.body ?? []) as { id?: string; durationMinutes?: unknown }[];
    if (!Array.isArray(items) || items.length === 0) {
      return reply.code(400).send({ error: { code: 'EMPTY_BATCH', message: 'body must be a non-empty array' } });
    }
    const seen = new Set(talks.map((t) => t.id));
    const errors: { index: number; code: string }[] = [];
    items.forEach((item, index) => {
      const d = item.durationMinutes;
      if (!Number.isInteger(d) || (d as number) < 5 || (d as number) > 120) {
        errors.push({ index, code: 'INVALID_DURATION' });
      } else if (!item.id || seen.has(item.id)) {
        errors.push({ index, code: 'DUPLICATE_ID' });
      }
      if (item.id) seen.add(item.id);
    });
    // FIXME: пересечения слотов внутри пакета не проверяются
    return { valid: items.length - errors.length, errors };
  });

  return app;
}

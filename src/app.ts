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

  app.post('/talks/bulk', async (request, reply) => {
    const items = (request.body ?? []) as Partial<(typeof talks)[number]>[];
    if (!Array.isArray(items) || items.length === 0) {
      return reply.code(400).send({ error: { code: 'EMPTY_BATCH', message: 'body must be a non-empty array' } });
    }
    const created: string[] = [];
    const failed: { index: number; code: string }[] = [];
    items.forEach((item, index) => {
      if (!item.id || !item.title || !item.slot || !Number.isInteger(item.durationMinutes)) {
        failed.push({ index, code: 'INVALID_TALK' });
      } else if (talks.some((t) => t.id === item.id)) {
        failed.push({ index, code: 'DUPLICATE_ID' });
      } else {
        talks.push(item as (typeof talks)[number]);
        created.push(item.id);
      }
    });
    return reply.code(failed.length ? 207 : 201).send({ created, failed });
  });

  return app;
}

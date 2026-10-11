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

  app.patch('/talks/:id/tags', async (request, reply) => {
    const { id } = request.params as { id: string };
    const { add = [], remove = [] } = (request.body ?? {}) as { add?: string[]; remove?: string[] };
    const talk = talks.find((t) => t.id === id);
    if (!talk) {
      return reply.code(404).send({ error: { code: 'TALK_NOT_FOUND', message: 'talk not found' } });
    }
    const tags = new Set([...(talk.tags ?? []), ...add]);
    talk.tags = [...tags].filter((tag) => !remove.includes(tag));
    return talk;
  });

  return app;
}

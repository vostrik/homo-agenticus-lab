import Fastify from 'fastify';
import { talks } from './data/talks.js';
import { track } from './analytics.js';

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

  app.post('/talks/:id/reschedule', async (request, reply) => {
    const { id } = request.params as { id: string };
    const { slot } = (request.body ?? {}) as { slot?: string };
    const talk = talks.find((t) => t.id === id);
    if (!talk) {
      return reply.code(404).send({ error: 'talk not found' });
    }
    if (!slot || Number.isNaN(Date.parse(slot))) {
      return reply.code(400).send({ error: 'slot must be an ISO 8601 date-time' });
    }
    const from = talk.slot;
    talk.slot = slot;
    track('talk_moved', { talkId: id, from, to: slot });
    return talk;
  });

  return app;
}

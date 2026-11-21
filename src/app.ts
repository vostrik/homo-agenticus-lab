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

  app.post('/talks/:id/reschedule', async (request, reply) => {
    const { id } = request.params as { id: string };
    const { slot } = (request.body ?? {}) as { slot?: string };
    const talk = talks.find((t) => t.id === id);
    if (!talk) {
      return reply.code(404).send({ error: { code: 'TALK_NOT_FOUND', message: 'talk not found' } });
    }
    if (!slot || Number.isNaN(Date.parse(slot))) {
      return reply.code(400).send({ error: { code: 'INVALID_SLOT', message: 'slot must be an ISO 8601 date-time' } });
    }
    const busy = talks.some((t) => t.id !== id && t.track === talk.track && Date.parse(t.slot) === Date.parse(slot));
    if (busy) {
      return reply.code(409).send({ error: { code: 'SLOT_TAKEN', message: 'slot is taken in this track' } });
    }
    talk.slot = slot;
    return talk;
  });

  return app;
}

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
    const start = Date.parse(slot);
    const end = start + talk.durationMinutes * 60_000;
    const clash = talks.find(
      (t) =>
        t.id !== id &&
        t.track === talk.track &&
        start < Date.parse(t.slot) + t.durationMinutes * 60_000 &&
        Date.parse(t.slot) < end,
    );
    if (clash) {
      const step = 30 * 60_000;
      const busy = (s: number) =>
        talks.some(
          (t) =>
            t.id !== id &&
            t.track === talk.track &&
            s < Date.parse(t.slot) + t.durationMinutes * 60_000 &&
            Date.parse(t.slot) < s + talk.durationMinutes * 60_000,
        );
      let next = start + step;
      while (busy(next)) next += step;
      const nextFreeSlot = new Date(next).toISOString();
      track('talk_reschedule_started', { talkId: id, slot, clashWith: clash.id, outcome: 'blocked', nextFreeSlot });
      return reply.code(409).send({ error: `slot is taken by ${clash.id}`, nextFreeSlot });
    }
    talk.slot = slot;
    return talk;
  });

  return app;
}

import Fastify from 'fastify';
import { endOf, talks } from './data/talks.js';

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

  app.get('/export/agenda', async (request, reply) => {
    const { track } = request.query as { track?: string };
    const inTrack = talks
      .filter((t) => t.track === track)
      .sort((a, b) => Date.parse(a.slot) - Date.parse(b.slot));
    if (inTrack.length === 0) {
      return reply.code(404).send({ error: { code: 'TRACK_NOT_FOUND', message: 'track not found' } });
    }
    const hhmm = (ms: number) => new Date(ms + 3 * 3_600_000).toISOString().slice(11, 16);
    const lines = inTrack.map((t) => `${hhmm(Date.parse(t.slot))}–${hhmm(endOf(t))}  ${t.title} — ${t.speaker} (${t.durationMinutes} мин)`);
    return reply.type('text/plain; charset=utf-8').send([`Трек ${track}`, '', ...lines].join('\n'));
  });

  return app;
}

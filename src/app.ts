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

  app.get('/talks/:id/ics', async (request, reply) => {
    const { id } = request.params as { id: string };
    const talk = talks.find((t) => t.id === id);
    if (!talk) {
      return reply.code(404).send({ error: { code: 'TALK_NOT_FOUND', message: 'talk not found' } });
    }
    const stamp = (ms: number) => new Date(ms).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const start = Date.parse(talk.slot);
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//homo-agenticus-lab//schedule//RU',
      'BEGIN:VEVENT',
      `UID:${talk.id}@homo-agenticus-lab`,
      `DTSTART:${stamp(start)}`,
      `DTEND:${stamp(start + talk.durationMinutes * 60_000)}`,
      `SUMMARY:${talk.title}`,
      `DESCRIPTION:${talk.speaker}, ${talk.track}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');
    return reply.type('text/calendar; charset=utf-8').send(ics);
  });

  return app;
}

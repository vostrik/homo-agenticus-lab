import Fastify from 'fastify';
import { talks } from './data/talks.js';

export function buildApp() {
  const app = Fastify();

  app.get('/health', async () => ({ status: 'ok' }));

  app.get('/talks', async () => talks);

  app.get('/talks/:id/ics', async (request, reply) => {
    const { id } = request.params as { id: string };
    const talk = talks.find((t) => t.id === id);
    if (!talk) {
      return reply.code(404).send({ message: 'talk not found' });
    }
    const stamp = (iso: string) => new Date(iso).toISOString().replace(/[-:]|\.\d{3}/g, '');
    const end = new Date(new Date(talk.slot).getTime() + talk.durationMinutes * 60_000).toISOString();
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'BEGIN:VEVENT',
      `UID:${talk.id}@homo-agenticus`,
      `DTSTART:${stamp(talk.slot)}`,
      `DTEND:${stamp(end)}`,
      `SUMMARY:${talk.title}`,
      `DESCRIPTION:${talk.speaker}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');
    return reply.type('text/calendar; charset=utf-8').send(ics);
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

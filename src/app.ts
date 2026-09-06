import Fastify from 'fastify';
import { talks } from './data/talks.js';

export function buildApp() {
  const app = Fastify();

  app.get('/health', async () => ({ status: 'ok' }));

  app.get('/talks', async () => talks);

  app.get('/schedule.csv', async (_request, reply) => {
    const escape = (value: string) => `"${value.replace(/"/g, '""')}"`;
    const header = 'id,title,speaker,track,slot,durationMinutes';
    const rows = talks.map((t) =>
      [t.id, escape(t.title), escape(t.speaker), escape(t.track), t.slot, String(t.durationMinutes)].join(','),
    );
    return reply.type('text/csv; charset=utf-8').send([header, ...rows].join('\n'));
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

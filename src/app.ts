import Fastify from 'fastify';
import { talks } from './data/talks.js';

export function buildApp() {
  const app = Fastify();
  app.addContentTypeParser('text/csv', { parseAs: 'string' }, (_req, body, done) => done(null, body));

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

  app.post('/talks/import', async (request, reply) => {
    const csv = typeof request.body === 'string' ? request.body : '';
    const rows = csv.trim().split('\n').slice(1).filter(Boolean);
    if (rows.length === 0) {
      return reply.code(400).send({ error: { code: 'EMPTY_CSV', message: 'no rows to import' } });
    }
    // TODO: проверить durationMinutes (5–120) и дубли id
    // TODO: кавычки и запятые внутри полей
    const imported = rows.map((row) => {
      const [id, title, speaker, track, slot, duration] = row.split(',');
      return { id, title, speaker, track, slot, durationMinutes: Number(duration) };
    });
    talks.push(...imported);
    return { imported: imported.length };
  });

  return app;
}

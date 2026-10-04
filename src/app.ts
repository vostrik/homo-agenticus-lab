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

  app.get('/search', async (request, reply) => {
    const { q } = request.query as { q?: string };
    if (!q || q.trim() === '') {
      return reply.code(400).send({ error: { code: 'EMPTY_QUERY', message: 'q must not be empty' } });
    }
    const needle = q.trim().toLowerCase();
    const scored: { talk: (typeof talks)[number]; score: number }[] = [];
    for (const talk of talks) {
      const title = talk.title.trim().toLowerCase();
      if (title === needle) {
        scored.push({ talk, score: 3 });
        continue;
      }
      if (title.startsWith(needle)) {
        scored.push({ talk, score: 2 });
        continue;
      }
      if (title.includes(needle)) {
        scored.push({ talk, score: 1 });
        continue;
      }
      const speaker = talk.speaker.trim().toLowerCase();
      if (speaker === needle) {
        scored.push({ talk, score: 3 });
        continue;
      }
      if (speaker.startsWith(needle)) {
        scored.push({ talk, score: 2 });
        continue;
      }
      if (speaker.includes(needle)) {
        scored.push({ talk, score: 1 });
        continue;
      }
    }
    return scored.sort((a, b) => b.score - a.score).map((s) => s.talk);
  });

  return app;
}

import Fastify from 'fastify';
import { talks } from './data/talks.js';

export function buildApp() {
  const app = Fastify();

  app.get('/health', async () => ({ status: 'ok' }));

  app.get('/talks', async () => talks);

  app.get('/stats', async () => {
    const total = talks.reduce((sum, t) => sum + t.durationMinutes, 0);
    return {
      talks: talks.length,
      totalMinutes: total,
      averageMinutes: talks.length === 0 ? 0 : Math.round(total / talks.length),
    };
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

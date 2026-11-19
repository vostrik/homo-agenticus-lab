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

  app.post('/talks/validate', async (request, reply) => {
    const value = (request.body as { durationMinutes?: unknown } | undefined)?.durationMinutes;
    if (!Number.isInteger(value) || (value as number) < 5 || (value as number) > 120) {
      return reply.code(400).send({
        error: { code: 'INVALID_DURATION', message: 'durationMinutes must be an integer between 5 and 120' },
      });
    }
    return { ok: true };
  });

  return app;
}

import Fastify from 'fastify';
import { talks } from './data/talks.js';

export function buildApp() {
  const app = Fastify();

  app.get('/health', async () => ({ status: 'ok' }));

  app.get('/talks', async () => talks);

  app.delete('/talks/:id', async (request, reply) => {
    const { id } = request.params as { id: string };
    const index = talks.findIndex((t) => t.id === id);
    if (index === -1) {
      return reply.code(404).send({ error: 'talk not found' });
    }
    talks.splice(index, 1);
    return reply.code(204).send();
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

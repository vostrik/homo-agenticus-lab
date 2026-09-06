import Fastify from 'fastify';
import { talks, type Talk } from './data/talks.js';

export function buildApp() {
  const app = Fastify();

  app.get('/health', async () => ({ status: 'ok' }));

  app.get('/talks', async () => talks);

  app.post('/talks', async (request, reply) => {
    const body = request.body as Partial<Talk> | undefined;
    const required = ['title', 'speaker', 'track', 'slot'] as const;

    for (const field of required) {
      if (typeof body?.[field] !== 'string' || body[field]?.trim() === '') {
        return reply.code(400).send({ error: `${field} is required` });
      }
    }
    if (!Number.isInteger(body?.durationMinutes) || (body?.durationMinutes ?? 0) <= 0) {
      return reply.code(400).send({ error: 'durationMinutes must be a positive integer' });
    }
    if (Number.isNaN(Date.parse(body!.slot!))) {
      return reply.code(400).send({ error: 'slot must be an ISO 8601 timestamp' });
    }

    const talk: Talk = {
      id: `t${talks.length + 1}`,
      title: body!.title!,
      speaker: body!.speaker!,
      track: body!.track!,
      slot: body!.slot!,
      durationMinutes: body!.durationMinutes!,
    };
    talks.push(talk);
    return reply.code(201).send(talk);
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

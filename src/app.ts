import Fastify from 'fastify';
import { talks } from './data/talks.js';

const SORT_FIELDS = ['title'] as const;

type SortField = (typeof SORT_FIELDS)[number];

function isSortField(value: unknown): value is SortField {
  return typeof value === 'string' && (SORT_FIELDS as readonly string[]).includes(value);
}

export function buildApp() {
  const app = Fastify();

  app.get('/health', async () => ({ status: 'ok' }));

  app.get('/talks', async (request, reply) => {
    const { sort } = request.query as { sort?: unknown };
    if (sort === undefined) {
      return talks;
    }
    if (!isSortField(sort)) {
      return reply
        .code(400)
        .send({ error: `invalid 'sort': supported values are ${SORT_FIELDS.join(', ')}` });
    }
    return [...talks].sort((a, b) => a[sort].localeCompare(b[sort], 'ru'));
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

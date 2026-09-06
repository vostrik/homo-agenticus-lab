import Fastify from 'fastify';
import { talks, type Talk } from './data/talks.js';

export function buildApp() {
  const app = Fastify();

  app.get('/health', async () => ({ status: 'ok' }));

  app.get('/talks', async () => talks);

  app.get('/schedule', async (request, reply) => {
    const { track } = request.query as { track?: string };

    if (track !== undefined && track.trim() === '') {
      return reply.code(400).send({ error: 'track must not be empty' });
    }

    const selected = track === undefined ? talks : talks.filter((t) => t.track === track);
    if (track !== undefined && selected.length === 0) {
      return reply.code(404).send({ error: 'track not found' });
    }

    const byTrack = new Map<string, Talk[]>();
    for (const talk of selected) {
      const group = byTrack.get(talk.track);
      if (group) {
        group.push(talk);
      } else {
        byTrack.set(talk.track, [talk]);
      }
    }

    return [...byTrack.entries()]
      .map(([name, trackTalks]) => ({
        track: name,
        talks: [...trackTalks].sort((a, b) => Date.parse(a.slot) - Date.parse(b.slot)),
      }))
      .sort((a, b) => a.track.localeCompare(b.track));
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

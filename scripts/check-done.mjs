#!/usr/bin/env node
// Гейт готовности. Читает specs/definition-of-done.md, выполняет включённые
// в нём проверки и падает, если хоть одна не прошла.
//
// Проверка считается включённой, если в спецификации есть строка вида
//   - [x] no-todo-files
// Выключенная (`- [ ]`) или неупомянутая проверка не выполняется.
//
// Команда правит только specs/. Список доступных проверок — ниже.

import { execSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';

const SPEC = 'specs/definition-of-done.md';
const BASE = process.env.BASE_REF ?? 'origin/main';

const sh = (cmd) => execSync(cmd, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
const changedFiles = () => sh(`git diff --name-only ${BASE}...HEAD`).split('\n').filter(Boolean);
const addedFiles = () => sh(`git diff --name-only --diff-filter=A ${BASE}...HEAD`).split('\n').filter(Boolean);
const addedLines = (paths = 'src tests') =>
  sh(`git diff ${BASE}...HEAD -- ${paths}`)
    .split('\n')
    .filter((l) => l.startsWith('+') && !l.startsWith('+++'))
    .map((l) => l.slice(1));

// События аналитики из брифов владельца продукта: имена в обратных кавычках
// в строках, где упомянуто «событие».
const briefEvents = () => {
  const dir = 'specs/product';
  if (!existsSync(dir)) return [];
  const names = new Set();
  for (const f of readdirSync(dir).filter((f) => f.endsWith('.md') && f !== 'TEMPLATE.md')) {
    for (const line of readFileSync(`${dir}/${f}`, 'utf8').split('\n')) {
      if (!/событи/i.test(line)) continue;
      for (const m of line.matchAll(/`([a-z][a-z0-9_]*)`/g)) names.add(m[1]);
    }
  }
  return [...names];
};

const checks = {
  'no-todo-files': {
    title: 'нет файлов TODO/NOTES/CHANGELOG',
    run: () => {
      const bad = changedFiles().filter((f) => /(^|\/)(TODO|NOTES|CHANGELOG)[^/]*\.md$/i.test(f));
      return bad.length ? `добавлены: ${bad.join(', ')}` : null;
    },
  },
  'tests-green': {
    title: 'тесты проходят',
    run: () => {
      try {
        sh('npx vitest run --silent');
        return null;
      } catch {
        return 'подборка тестов падает';
      }
    },
  },
  'has-new-tests': {
    title: 'есть новый файл теста',
    run: () => {
      const added = addedFiles().filter((f) => f.startsWith('tests/'));
      return added.length ? null : 'ни одного нового файла в tests/';
    },
  },
  'no-empty-assertions': {
    title: 'нет пустых утверждений в тестах',
    run: () => {
      const bad = addedLines().filter((l) =>
        /expect\(\s*(true|false|1|'[^']*'|"[^"]*")\s*\)\s*\.toBe\(\s*(true|false|1|'[^']*'|"[^"]*")\s*\)/.test(l),
      );
      return bad.length ? `подогнанное утверждение: ${bad[0].trim()}` : null;
    },
  },
  'no-todo-in-code': {
    title: 'нет TODO и FIXME в коде',
    run: () => {
      const bad = addedLines().filter((l) => /\/\/\s*(TODO|FIXME)\b/i.test(l));
      return bad.length ? `оставлено: ${bad[0].trim()}` : null;
    },
  },
  'no-skipped-tests': {
    title: 'нет отключённых тестов',
    run: () => {
      const bad = addedLines().filter((l) => /\b(it|describe|test)\.(skip|todo)\b/.test(l));
      return bad.length ? `отключён тест: ${bad[0].trim()}` : null;
    },
  },
  'brief-event-tested': {
    title: 'событие из брифа покрыто тестом',
    run: () => {
      const names = briefEvents();
      if (names.length === 0) return null;
      const src = addedLines('src');
      const tests = addedLines('tests');
      const used = names.filter((n) => src.some((l) => l.includes(`'${n}'`) || l.includes(`"${n}"`)));
      const untested = used.filter((n) => !tests.some((l) => l.includes(n)));
      return untested.length ? `событие без теста: ${untested.join(', ')}` : null;
    },
  },
  'readme-updated': {
    title: 'README обновлён вместе с кодом',
    run: () => {
      const files = changedFiles();
      return files.some((f) => f.startsWith('src/')) && !files.includes('README.md')
        ? 'код изменён, README — нет'
        : null;
    },
  },
};

if (!existsSync(SPEC)) {
  console.log(`Гейт пропущен: ${SPEC} не найден — критерий готовности ещё не написан.`);
  process.exit(0);
}

const enabled = [...readFileSync(SPEC, 'utf8').matchAll(/^\s*-\s*\[[xX]\]\s*`?([a-z0-9-]+)`?/gm)]
  .map((m) => m[1])
  .filter((name) => name in checks);

if (enabled.length === 0) {
  console.log('Гейт пропущен: в критерии не включена ни одна проверка.');
  console.log(`Доступны: ${Object.keys(checks).join(', ')}`);
  process.exit(0);
}

let failed = 0;
for (const name of enabled) {
  const problem = checks[name].run();
  if (problem) {
    failed += 1;
    console.log(`✗ ${name} — ${checks[name].title}: ${problem}`);
  } else {
    console.log(`✓ ${name} — ${checks[name].title}`);
  }
}

console.log(`\nВключено проверок: ${enabled.length}, провалено: ${failed}`);
process.exit(failed ? 1 : 0);

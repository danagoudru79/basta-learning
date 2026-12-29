// Finds the worked examples for a topic. The examples are in the solved-*.js files.
import { SOLVED_MATHS } from './solved-maths.js';
import { SOLVED_SCIENCE } from './solved-science.js';
import { SOLVED_OTHER } from './solved-other.js';

/** Every group of examples: { key, from, to, items }. A key that starts with "/" matches part of a topic address. */
export const GROUPS = [SOLVED_MATHS, SOLVED_SCIENCE, SOLVED_OTHER].flatMap((text) => {
  const groups = []; let open = [];
  for (const line of text.split('\n').map((l) => l.trim()).filter(Boolean)) {
    if (line.startsWith('# ')) {
      const [, key, from = -2, to = 12] = line.match(/^# (\S+)(?: (-?\d+)-(-?\d+))?$/);
      // Two headings in a row share the examples below them.
      if (open.length && open.at(-1).items.length) open = [];
      open.push({ key, from: +from, to: +to, items: open[0]?.items || [] });
      groups.push(open.at(-1));
    } else {
      const [question, steps, answer, sum] = line.split(' | ');
      open[0].items.push({ question, steps: steps.split(' ; '), answer, sum });
    }
  }
  return groups;
});

export function getSolved(topic, cls) {
  const fits = (g) => g.from <= cls.level && cls.level <= g.to
    && (g.key[0] === '/' ? topic.slug.includes(g.key.slice(1)) : topic.concepts.includes(g.key));
  return [...new Set(GROUPS.filter(fits).flatMap((g) => g.items))].slice(0, 6);
}

// Several LeetCode problems accept any valid ordering or witness.
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const ordered = (a) => [...a].map((v) => JSON.stringify(v)).sort();
function respectsOrder(sequence, dependencies, count) {
  if (
    sequence.length !== count ||
    new Set(sequence).size !== count ||
    sequence.some((v) => !Number.isInteger(v) || v < 0 || v >= count)
  )
    return false;
  const index = new Map(sequence.map((v, i) => [v, i]));
  return dependencies.every(([after, before]) => index.get(before) < index.get(after));
}
export function accepts(number, input, actual, expected) {
  if (same(actual, expected)) return true;
  if (typeof actual === 'number' && typeof expected === 'number')
    return [774, 1514].includes(number) && Math.abs(actual - expected) <= 1e-5;
  if (!Array.isArray(actual) || !Array.isArray(expected)) return false;
  if (number === 210)
    return expected.length > 0 && respectsOrder(actual, input.prerequisites, input.numCourses);
  if (number === 1203) {
    if (
      !expected.length ||
      !respectsOrder(
        actual,
        input.beforeItems.flatMap((pr, i) => pr.map((j) => [i, j])),
        input.n
      )
    )
      return false;
    const done = new Set();
    let previous;
    for (const i of actual) {
      const group = input.group[i] === -1 ? 'single-' + i : input.group[i];
      if (group === previous) continue;
      if (done.has(group)) return false;
      done.add(group);
      previous = group;
    }
    return true;
  }
  if (number === 49)
    return same(
      ordered(actual.map((g) => [...g].sort())),
      ordered(expected.map((g) => [...g].sort()))
    );
  if (number === 1489)
    return (
      actual.length === 2 && actual.every((group, i) => same(ordered(group), ordered(expected[i])))
    );
  if (
    [1, 15, 18, 39, 40, 46, 47, 51, 77, 78, 90, 113, 131, 212, 347, 973, 802, 2115].includes(number)
  )
    return same(ordered(actual), ordered(expected));
  return false;
}

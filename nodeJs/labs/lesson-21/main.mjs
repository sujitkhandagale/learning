async function mapLimit(items, limit, task) {
  if (!Number.isInteger(limit) || limit < 1) throw new RangeError("Invalid limit");
  const results = new Array(items.length);
  let next = 0;
  async function worker() {
    while (next < items.length) {
      const index = next++;
      results[index] = await task(items[index]);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;
}
console.log(await mapLimit([1, 2, 3, 4], 2, async (value) => value * 2));

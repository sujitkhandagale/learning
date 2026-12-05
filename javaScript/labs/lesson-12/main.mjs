function* lessonNumbers(start, end) {
  for (let number = start; number <= end; number += 1) yield number;
}
const iterator = lessonNumbers(9, 12);
console.log(iterator.next().value);
console.log([...iterator].join(","));
for (const number of lessonNumbers(1, 1000000)) {
  console.log(number);
  if (number === 2) break;
}

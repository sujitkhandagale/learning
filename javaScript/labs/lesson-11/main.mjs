const lessons = [{ id: 1, title: "Maps" }, { id: 2, title: "Sets" }];
const byId = new Map(lessons.map((lesson) => [lesson.id, lesson]));
const tags = new Set(["web", "web", "data"]);
const metadata = new WeakMap();
metadata.set(lessons[0], { viewed: true });
console.log(byId.get(2).title);
console.log([...tags].join(", "));
console.log(metadata.get(lessons[0]).viewed);
console.log(new Set([{ id: 1 }, { id: 1 }]).size);

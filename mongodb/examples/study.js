const practice = db.getSiblingDB("learning_tutorial_mongo");
const lessons = [
  { _id: "module", title: "Modules", category: "javascript", minutes: 30, done: true },
  { _id: "async", title: "Async work", category: "javascript", minutes: 40, done: false },
  { _id: "index", title: "Indexes", category: "database", minutes: 25, done: true }
];
for (const lesson of lessons) {
  practice.project_lessons.replaceOne({ _id: lesson._id }, lesson, { upsert: true });
}
practice.project_lessons.createIndex({ category: 1, done: 1 });
const report = practice.project_lessons.aggregate([
  { $match: { _id: { $in: lessons.map((lesson) => lesson._id) } } },
  { $group: {
    _id: "$category",
    total: { $sum: 1 },
    completed: { $sum: { $cond: ["$done", 1, 0] } },
    minutes: { $sum: "$minutes" }
  } },
  { $sort: { _id: 1 } }
]).toArray();
printjson(report);

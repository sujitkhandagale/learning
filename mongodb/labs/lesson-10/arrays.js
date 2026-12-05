const lab = db.getSiblingDB("learning_advanced_mongo");
lab.array_courses.replaceOne({ _id: "java" }, { _id: "java", lessons: [
  { id: "streams", level: "advanced", done: false },
  { id: "types", level: "foundation", done: false }
] }, { upsert: true });
printjson(lab.array_courses.findOne({ lessons: { $elemMatch: { id: "streams", done: false } } }));
lab.array_courses.updateOne({ _id: "java" }, { $set: { "lessons.$[lesson].done": true } },
  { arrayFilters: [{ "lesson.level": "advanced" }] });
printjson(lab.array_courses.findOne({ _id: "java" }).lessons);

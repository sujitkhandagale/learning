const lab = db.getSiblingDB("learning_advanced_mongo");
lab.lookup_courses.replaceOne({ _id: "web" }, { _id: "web", title: "Web" }, { upsert: true });
lab.lookup_lessons.replaceOne({ _id: "routing" }, { _id: "routing", courseId: "web", title: "Routing" }, { upsert: true });
lab.lookup_lessons.createIndex({ courseId: 1 });
printjson(lab.lookup_courses.aggregate([
  { $match: { _id: "web" } },
  { $lookup: { from: "lookup_lessons", let: { course: "$_id" }, pipeline: [
    { $match: { $expr: { $eq: ["$courseId", "$$course"] } } },
    { $project: { _id: 0, title: 1 } }
  ], as: "lessons" } }
]).toArray());

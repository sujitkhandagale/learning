const lab = db.getSiblingDB("learning_advanced_mongo");
lab.model_courses.replaceOne({ _id: "javascript" }, {
  _id: "javascript", title: "JavaScript", settings: { level: "advanced" },
  outline: [{ id: "workers", title: "Web Workers" }, { id: "storage", title: "Storage" }]
}, { upsert: true });
lab.model_progress.updateOne({ userId: "learner-a", courseId: "javascript" },
  { $set: { completedLessonIds: ["workers"] } }, { upsert: true });
printjson(lab.model_courses.findOne({ _id: "javascript" }));

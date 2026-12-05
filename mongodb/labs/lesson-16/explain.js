const lab = db.getSiblingDB("learning_advanced_mongo");
lab.plan_lessons.replaceOne({ _id: 1 }, { _id: 1, category: "java", minutes: 30, title: "Streams" }, { upsert: true });
lab.plan_lessons.createIndex({ category: 1, minutes: -1, title: 1 });
printjson(lab.plan_lessons.find({ category: "java" }, { _id: 0, minutes: 1, title: 1 })
  .sort({ minutes: -1 }).explain("executionStats"));

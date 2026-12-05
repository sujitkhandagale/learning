const lab = db.getSiblingDB("learning_advanced_mongo");
lab.facet_lessons.replaceOne({ _id: 1 }, { _id: 1, title: "Aggregation", tags: ["data", "backend"] }, { upsert: true });
lab.facet_lessons.replaceOne({ _id: 2 }, { _id: 2, title: "UI", tags: ["web"] }, { upsert: true });
printjson(lab.facet_lessons.aggregate([
  { $match: { _id: { $in: [1, 2] } } },
  { $facet: {
    page: [{ $sort: { _id: 1 } }, { $limit: 1 }, { $project: { _id: 0, title: 1 } }],
    counts: [{ $count: "total" }],
    tags: [{ $unwind: "$tags" }, { $group: { _id: "$tags", lessons: { $sum: 1 } } }, { $sort: { _id: 1 } }]
  } }
]).toArray());

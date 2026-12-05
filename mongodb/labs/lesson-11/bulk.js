const lab = db.getSiblingDB("learning_advanced_mongo");
lab.bulk_lessons.createIndex({ slug: 1 }, { unique: true });
const result = lab.bulk_lessons.bulkWrite([
  { updateOne: { filter: { slug: "indexes" }, update: { $set: { title: "Indexes" }, $setOnInsert: { done: false } }, upsert: true } },
  { updateOne: { filter: { slug: "transactions" }, update: { $set: { title: "Transactions" }, $setOnInsert: { done: false } }, upsert: true } }
], { ordered: false });
printjson({ upserted: result.upsertedCount, matched: result.matchedCount });
printjson(lab.bulk_lessons.find({}, { _id: 0 }).sort({ slug: 1 }).toArray());

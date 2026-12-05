const lab = db.getSiblingDB("learning_advanced_mongo");
lab.migration_lessons.updateOne({ _id: "legacy" }, { $setOnInsert: { title: "Legacy lesson" } }, { upsert: true });
lab.migration_lessons.updateMany({}, [{ $set: {
  done: { $ifNull: ["$done", false] }, schemaVersion: 2
} }]);
print(lab.migration_lessons.countDocuments({ done: { $exists: false } }));
lab.runCommand({ collMod: "migration_lessons", validator: { $jsonSchema: {
  bsonType: "object", required: ["title", "done", "schemaVersion"],
  properties: { title: { bsonType: "string" }, done: { bsonType: "bool" }, schemaVersion: { enum: [2] } }
} }, validationLevel: "strict", validationAction: "error" });

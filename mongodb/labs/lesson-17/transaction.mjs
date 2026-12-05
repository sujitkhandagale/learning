import { MongoClient } from "mongodb";
const client = new MongoClient(process.env.MONGODB_URI ?? "mongodb://127.0.0.1:27017");
await client.connect();
const lab = client.db("learning_advanced_mongo");
const session = client.startSession();
try {
  await lab.collection("transaction_lessons").updateOne({ _id: "streams" }, { $setOnInsert: { done: false } }, { upsert: true });
  await session.withTransaction(async () => {
    await lab.collection("transaction_lessons").updateOne({ _id: "streams" }, { $set: { done: true } }, { session });
    await lab.collection("transaction_events").updateOne({ _id: "streams-completed" }, { $set: { lessonId: "streams", type: "completed" } }, { upsert: true, session });
  }, { readConcern: { level: "snapshot" }, writeConcern: { w: "majority" } });
  console.log("Committed lesson and event");
} finally {
  await session.endSession();
  await client.close();
}

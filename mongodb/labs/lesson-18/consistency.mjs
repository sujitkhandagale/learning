import { MongoClient } from "mongodb";
const client = new MongoClient(process.env.MONGODB_URI ?? "mongodb://127.0.0.1:27017");
await client.connect();
const session = client.startSession({ causalConsistency: true });
try {
  const lessons = client.db("learning_advanced_mongo").collection("consistent_lessons");
  await lessons.updateOne({ _id: "consistency" }, { $set: { done: true } }, { upsert: true, session, writeConcern: { w: "majority" } });
  const lesson = await lessons.findOne({ _id: "consistency" }, { session, readConcern: { level: "majority" } });
  console.log(lesson.done);
} finally { await session.endSession(); await client.close(); }

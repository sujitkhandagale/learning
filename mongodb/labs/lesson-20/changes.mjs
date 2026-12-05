import { MongoClient } from "mongodb";
const client = new MongoClient(process.env.MONGODB_URI ?? "mongodb://127.0.0.1:27017");
await client.connect();
const stream = client.db("learning_advanced_mongo").collection("stream_lessons")
  .watch([], { fullDocument: "updateLookup" });
const timer = setTimeout(() => stream.close().catch(console.error), 15000);
try {
  for await (const change of stream) {
    console.log(change.operationType, JSON.stringify(change._id));
    break;
  }
} finally { clearTimeout(timer); await stream.close(); await client.close(); }

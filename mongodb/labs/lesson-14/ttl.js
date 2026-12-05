const lab = db.getSiblingDB("learning_advanced_mongo");
lab.ttl_sessions.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });
lab.ttl_sessions.updateOne({ _id: "practice-session" }, {
  $set: { userId: "learner-a", expiresAt: new Date(Date.now() + 60000) }
}, { upsert: true });
printjson(lab.ttl_sessions.findOne({ _id: "practice-session", expiresAt: { $gt: new Date() } }));

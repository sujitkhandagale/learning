sh.enableSharding("learning_advanced_mongo");
const lab = db.getSiblingDB("learning_advanced_mongo");
lab.sharded_events.createIndex({ tenantId: "hashed" });
sh.shardCollection("learning_advanced_mongo.sharded_events", { tenantId: "hashed" });
printjson(lab.sharded_events.find({ tenantId: "practice-tenant" }).explain("queryPlanner"));

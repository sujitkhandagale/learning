const lab = db.getSiblingDB("learning_advanced_mongo");
lab.partial_accounts.createIndex({ email: 1 }, {
  unique: true, partialFilterExpression: { active: true, email: { $type: "string" } }
});
lab.partial_accounts.replaceOne({ _id: "active-a" }, { _id: "active-a", email: "learner@example.test", active: true }, { upsert: true });
lab.partial_accounts.replaceOne({ _id: "archived-a" }, { _id: "archived-a", email: "learner@example.test", active: false }, { upsert: true });
printjson(lab.partial_accounts.find({ active: true, email: "learner@example.test" }).toArray());

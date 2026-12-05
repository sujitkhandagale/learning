const lab = db.getSiblingDB("learning_advanced_mongo");
lab.createRole({ role: "studyReader", privileges: [
  { resource: { db: "learning_advanced_mongo", collection: "" }, actions: ["find"] }
], roles: [] });
printjson(lab.getRole("studyReader", { showPrivileges: true }));

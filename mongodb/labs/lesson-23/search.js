const lab = db.getSiblingDB("learning_advanced_mongo");
lab.search_places.replaceOne({ _id: "mumbai" }, { _id: "mumbai", title: "Mumbai study library", location: { type: "Point", coordinates: [72.8777, 19.0760] } }, { upsert: true });
lab.search_places.createIndex({ location: "2dsphere" });
lab.search_places.createIndex({ title: "text" });
printjson(lab.search_places.find({ location: { $near: {
  $geometry: { type: "Point", coordinates: [72.8777, 19.0760] }, $maxDistance: 1000
} } }, { _id: 0, title: 1 }).toArray());
printjson(lab.search_places.find({ $text: { $search: "library" } }, { _id: 0, title: 1 }).toArray());

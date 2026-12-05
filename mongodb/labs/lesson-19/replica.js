const status = rs.status();
printjson(status.members.map((member) => ({
  name: member.name, state: member.stateStr, health: member.health, optimeDate: member.optimeDate
})));
printjson(db.hello());

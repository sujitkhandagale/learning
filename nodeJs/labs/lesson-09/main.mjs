const text = "café";
const bytes = Buffer.from(text, "utf8");
console.log(text.length, bytes.length);
console.log(bytes.toString("hex"));
const header = Buffer.alloc(4);
header.writeUInt32BE(24, 0);
console.log(header.readUInt32BE(0));
console.log(Buffer.from(bytes.toString("base64"), "base64").equals(bytes));

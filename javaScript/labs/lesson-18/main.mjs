const buffer = new ArrayBuffer(4);
const view = new DataView(buffer);
view.setUint16(0, 513, true);
view.setUint16(2, 7, true);
console.log([...new Uint8Array(buffer)].join(","));
console.log(view.getUint16(0, true));
const copy = buffer.slice(0);
new Uint8Array(copy)[0] = 0;
console.log(new Uint8Array(buffer)[0]);

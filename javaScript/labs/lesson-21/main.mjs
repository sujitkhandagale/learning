function createSubscription(bus, listener) {
  bus.addEventListener("update", listener);
  let active = true;
  return () => {
    if (!active) return;
    active = false;
    bus.removeEventListener("update", listener);
  };
}
const bus = new EventTarget();
let received = 0;
const dispose = createSubscription(bus, () => received++);
bus.dispatchEvent(new Event("update"));
dispose(); dispose();
bus.dispatchEvent(new Event("update"));
console.log(received);

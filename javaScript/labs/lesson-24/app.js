const request = indexedDB.open("study-advanced-lab", 1);
request.onupgradeneeded = () => request.result.createObjectStore("notes", { keyPath: "id" });
request.onerror = () => console.error(request.error);
request.onsuccess = () => {
  const db = request.result;
  const tx = db.transaction("notes", "readwrite");
  tx.objectStore("notes").put({ id: 1, title: "Offline study" });
  tx.oncomplete = () => { console.log("Note committed"); db.close(); };
  tx.onerror = () => console.error(tx.error);
};
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch(console.error);
}

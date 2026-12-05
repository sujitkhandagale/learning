import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
function StudyDialog({ onClose }) {
  const dialog = useRef(null);
  useEffect(() => {
    const previous = document.activeElement;
    dialog.current.showModal();
    return () => { dialog.current?.close(); previous?.focus(); };
  }, []);
  return createPortal(<dialog ref={dialog} onClose={() => { if (!dialog.current?.open) onClose(); }} aria-labelledby="dialog-title">
    <h2 id="dialog-title">Study settings</h2>
    <form method="dialog"><button>Close settings</button></form>
  </dialog>, document.body);
}
export default function App() {
  const [open, setOpen] = useState(false);
  return <main><button onClick={() => setOpen(true)}>Open settings</button>{open && <StudyDialog onClose={() => setOpen(false)} />}</main>;
}

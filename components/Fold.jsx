'use client';

import { useId, useRef, useState } from 'react';

/* On a phone a long section shows its opening, then a button to read the rest.
   From 768px up the fold does nothing: the section is shown whole. Folding
   back returns the reader to where the section starts. */
export default function Fold({ more, less, small, children }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const box = useRef(null);
  const toggle = () => {
    setOpen((v) => !v);
    if (open) box.current?.scrollIntoView({ block: 'start' });
  };
  return (
    <div className={`fold${small ? ' fold-sm' : ''}`} data-open={open ? 'true' : 'false'}>
      <div className="fold-body" id={id} ref={box}>{children}</div>
      <div className="fold-bar">
        <button type="button" className="fold-btn" aria-expanded={open} aria-controls={id} onClick={toggle}>
          <span>{open ? less : more}</span>
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
        </button>
      </div>
    </div>
  );
}

'use client';

import { useEffect, useRef } from 'react';

/* The current year. The pages are prebuilt, so their HTML carries the year of
   the last deploy. React keeps that text while it hydrates, and it is then set
   from the visitor's clock. */
export default function Year() {
  const el = useRef(null);
  useEffect(() => { el.current.textContent = String(new Date().getFullYear()); }, []);
  return <span ref={el} suppressHydrationWarning>{String(new Date().getFullYear())}</span>;
}

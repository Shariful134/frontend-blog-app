'use client';

import { useEffect } from 'react';

export default function AboutLayout({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.log(error);
  }, []);
  return (
    <div>
      <h1>Error..........</h1>
      <button onClick={() => reset()}> Retry</button>
    </div>
  );
}

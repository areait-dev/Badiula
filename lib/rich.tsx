import type { ReactNode } from 'react';

// Tag di formattazione usati nei messaggi (t.rich)
export const rich = {
  b: (chunks: ReactNode) => <strong>{chunks}</strong>,
  i: (chunks: ReactNode) => <em>{chunks}</em>,
  br: () => <br />,
};

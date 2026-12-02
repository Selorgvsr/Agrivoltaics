import type { CSSProperties, ReactNode } from 'react';

interface TagProps {
  children: ReactNode;
  /** Padding, radius and type size vary per use in the design. */
  style?: CSSProperties;
}

/** Yellow eyebrow label shown above section headings. */
export default function Tag({ children, style }: TagProps) {
  return (
    <span className="tag" style={style}>
      {children}
    </span>
  );
}

/** The three tag sizes the design uses. */
export const TAG_SM: CSSProperties = { padding: '4px 10px', borderRadius: 5, fontSize: 12, fontWeight: 500 };
export const TAG_SM_BOLD: CSSProperties = { padding: '5px 10px', borderRadius: 5, fontSize: 12, fontWeight: 600 };

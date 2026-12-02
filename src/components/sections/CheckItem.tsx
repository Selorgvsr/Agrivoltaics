import type { CSSProperties } from 'react';
import { CheckCircleIcon } from '@/assets/icons';

interface CheckItemProps {
  title: string;
  description: string;
  style?: CSSProperties;
}

/** Green check bullet: "**Title** - description". */
export default function CheckItem({ title, description, style }: CheckItemProps) {
  return (
    <div className="check-item" style={style}>
      <CheckCircleIcon className="check-item__icon" />
      <p className="check-item__text">
        <strong className="check-item__title">{title}</strong> - {description}
      </p>
    </div>
  );
}

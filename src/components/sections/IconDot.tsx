import type { ComponentType } from 'react';
import type { IconProps } from '@/assets/icons';

interface IconDotProps {
  icon: ComponentType<IconProps>;
  color: string;
}

/** 40px coloured circle holding a white line icon. */
export default function IconDot({ icon: Icon, color }: IconDotProps) {
  return (
    <span className="icon-dot" style={{ background: color }}>
      <Icon color="#FFFFFF" />
    </span>
  );
}

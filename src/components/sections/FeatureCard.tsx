import type { ComponentType, CSSProperties, ReactNode } from 'react';
import type { IconProps } from '@/assets/icons';
import { cn } from '@/utils/helpers';

export interface FeatureCardData {
  icon: ComponentType<IconProps>;
  title: string;
  text: ReactNode;
  /** Overrides the icon stroke width where the design differs. */
  iconStroke?: number;
}

interface FeatureCardProps extends FeatureCardData {
  /** The first card in each row is outlined; the rest are filled olive. */
  variant: 'outline' | 'filled';
  /** "lg" is the Projects page size (70px icon badge). */
  size?: 'md' | 'lg';
  /** Also set the text colour on the card itself (Land Partnership). */
  tinted?: boolean;
}

export default function FeatureCard({ icon: Icon, title, text, iconStroke, variant, size = 'md', tinted }: FeatureCardProps) {
  const lg = size === 'lg';
  const iconColor = variant === 'outline' && !lg ? '#FFFFFF' : '#7B9540';
  return (
    <div className={cn('feature-card', `feature-card--${variant}`, lg && 'feature-card--lg', tinted && 'feature-card--tinted')}>
      <span className="feature-card__icon">
        <Icon size={lg ? 34 : 26} color={iconColor} strokeWidth={iconStroke ?? (lg ? 1.4 : 1.6)} />
      </span>
      <h3 className="feature-card__title">{title}</h3>
      <p className="feature-card__text">{text}</p>
    </div>
  );
}

interface FeatureCardRowProps {
  cards: FeatureCardData[];
  size?: 'md' | 'lg';
  tinted?: boolean;
  className?: string;
  style?: CSSProperties;
}

/** Row of feature cards; wraps to a column on narrow screens. */
export function FeatureCardRow({ cards, size = 'md', tinted, className, style }: FeatureCardRowProps) {
  return (
    <div className={cn('feature-row', className)} style={{ display: 'flex', flexWrap: 'wrap', ...style }}>
      {cards.map((card, i) => (
        <FeatureCard key={card.title} {...card} size={size} tinted={tinted} variant={i === 0 ? 'outline' : 'filled'} />
      ))}
    </div>
  );
}

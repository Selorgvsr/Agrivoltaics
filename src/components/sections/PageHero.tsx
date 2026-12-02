import type { CSSProperties } from 'react';
import { cn } from '@/utils/helpers';

interface PageHeroProps {
  image: string;
  alt: string;
  title?: string;
  /** Colour shown while the photo loads. */
  background: string;
  /** "left": title sits in the 1280px container; "center": centred over the photo. */
  align?: 'left' | 'center';
  /** Content padding; nudges the title the way each design page does. */
  padding?: string;
  titleStyle?: CSSProperties;
}

/** Full-bleed photo banner with the page title, used at the top of every page. */
export default function PageHero({ image, alt, title, background, align = 'left', padding, titleStyle }: PageHeroProps) {
  return (
    <section className="hero" style={{ background }}>
      <img src={image} alt={alt} className="hero__image" decoding="async" />
      {title ? (
        <div className={cn('hero__content', `hero__content--${align}`)} style={{ padding }}>
          <h1 className="hero__title" style={titleStyle}>
            {title}
          </h1>
        </div>
      ) : null}
    </section>
  );
}

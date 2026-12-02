import type { ComponentType, CSSProperties, ReactNode } from 'react';
import {
  heroSolutions,
  solutionsBulbSeedling,
  solutionsCarbonCredit,
  solutionsCarbonTrading,
  solutionsCo2Forest,
  solutionsCsrGlobe,
  solutionsEcoHedge,
  solutionsPanelsCloudy,
  solutionsPanelsGrass,
  solutionsTomatoesCarrots,
  solutionsVegetables,
} from '@/assets/img';
import { CopyIcon, FileIcon, type IconProps } from '@/assets/icons';
import PageHero from '@/components/sections/PageHero';
import IconDot from '@/components/sections/IconDot';
import { usePageTitle } from '@/hooks/usePageTitle';

interface GalleryImage {
  src: string;
  alt: string;
  w: number;
  h: number;
}

const ENERGY_FOOD_GALLERY: GalleryImage[][] = [
  [
    { src: solutionsVegetables, alt: 'Fresh vegetables in a burlap sack', w: 293, h: 318 },
    { src: solutionsPanelsCloudy, alt: 'Solar panels on a grassy field under cloudy skies', w: 269, h: 318 },
  ],
  [
    { src: solutionsEcoHedge, alt: 'Hedge letters spelling ECO between solar panels', w: 378, h: 211 },
    { src: solutionsBulbSeedling, alt: 'Hand holding a light bulb with a seedling growing from it', w: 187, h: 211 },
  ],
  [
    { src: solutionsPanelsGrass, alt: 'Solar panels on green grass under blue sky', w: 293, h: 318 },
    { src: solutionsTomatoesCarrots, alt: 'Gloved hands holding tomatoes and carrots', w: 269, h: 318 },
  ],
];

const CARBON_GALLERY: GalleryImage[][] = [
  [
    { src: solutionsCo2Forest, alt: 'CO2 shape cut out of a forest canopy seen from above', w: 293, h: 319 },
    { src: solutionsCsrGlobe, alt: 'Corporate social responsibility illustration with a globe', w: 269, h: 319 },
  ],
  [
    { src: solutionsCarbonTrading, alt: 'Illustration of carbon credit trading between industry and forests', w: 375, h: 209 },
    // The design keeps this image at 187×211 beside a 375×209 partner.
    { src: solutionsCarbonCredit, alt: 'Magnifying glass over the words Carbon Credit on grass', w: 187, h: 211 },
  ],
];

const H2: CSSProperties = {
  margin: '0 0 40px',
  maxWidth: 420,
  fontFamily: 'var(--font-jakarta)',
  fontWeight: 600,
  fontSize: 'clamp(30px, 3vw, 42px)',
  lineHeight: 1.15,
  color: '#0F1530',
};
const LEAD: CSSProperties = { margin: '0 0 48px', fontSize: 16, lineHeight: 1.7, color: '#6A6F75' };
const H3: CSSProperties = { margin: '0 0 4px', fontWeight: 600, fontSize: 18, color: '#0F1530' };
const H4: CSSProperties = { margin: '0 0 6px', fontWeight: 600, fontSize: 18, color: '#0F1530' };
const BODY: CSSProperties = { margin: '0 0 28px', fontSize: 15, lineHeight: 1.7, color: '#1F2328' };
const LIST: CSSProperties = { margin: 0, paddingLeft: 34, fontSize: 15, lineHeight: 1.7, color: '#1F2328' };

const SECTION: CSSProperties = {
  boxSizing: 'border-box',
  maxWidth: 1180,
  margin: '0 auto',
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'space-between',
  gap: '48px 56px',
};

function Offering({
  icon,
  color,
  title,
  paragraphs,
  benefits,
  style,
}: {
  icon: ComponentType<IconProps>;
  color: string;
  title: string;
  paragraphs: ReactNode[];
  benefits: string[];
  style?: CSSProperties;
}) {
  return (
    <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start', ...style }}>
      <IconDot icon={icon} color={color} />
      <div style={{ minWidth: 0 }}>
        <h3 style={H3}>{title}</h3>
        {paragraphs.map((p, i) => (
          <p key={i} style={BODY}>
            {p}
          </p>
        ))}
        <h4 style={H4}>What we get:</h4>
        <ul style={LIST}>
          {benefits.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Gallery({ rows, variant }: { rows: GalleryImage[][]; variant: 'energy' | 'carbon' }) {
  return (
    <div className={`solution-gallery solution-gallery--${variant}`}>
      {rows.map((row, i) => (
        <div key={i} className="solution-gallery__row">
          {row.map((img) => (
            <img
              key={img.alt}
              src={img.src}
              alt={img.alt}
              loading="lazy"
              style={{
                flex: `${img.w} 1 0`,
                minWidth: 0,
                aspectRatio: `${img.w} / ${img.h}`,
                objectFit: 'cover',
                borderRadius: 8,
                display: 'block',
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

export default function Solutions() {
  usePageTitle('Solutions');

  return (
    <div className="page">
      <PageHero
        image={heroSolutions}
        alt="Young plant growing inside a glass light bulb"
        title="Solutions"
        background="#2f4a1e"
        align="center"
        padding="0 var(--gutter)"
        titleStyle={{ fontWeight: 700, fontSize: 'clamp(var(--title-min), 5.4vw, 76px)', textShadow: '0 2px 18px rgba(0,0,0,0.4)' }}
      />

      {/* Energy and food */}
      <section style={{ ...SECTION, padding: '88px var(--gutter) 40px' }}>
        <div style={{ flex: '1 1 420px', maxWidth: 540, minWidth: 0 }}>
          <h2 style={H2}>Agrivoltaics – Powering the Future with Energy and Food</h2>
          <p style={LEAD}>
            Agrivoltaics offers a cutting-edge solution that merges agriculture and solar energy production, transforming
            land use for maximum efficiency. This dual-purpose approach allows you to generate renewable power while growing
            crops, ensuring sustainable benefits for both energy and food supply chains.
          </p>
          <Offering
            icon={CopyIcon}
            color="#1A8CFF"
            title="Power"
            style={{ marginBottom: 40 }}
            paragraphs={[
              'With our advanced agrivoltaic installations, we offer homes, industries, and enterprises access to clean and renewable energy. Solar panels mounted above agricultural fields or rooftops provide reliable energy without compromising land for farming. Our solution reduces dependency on fossil fuels, slashes electricity costs, and enhances energy independence.',
            ]}
            benefits={[
              'Reduced energy bills with sustainable power',
              'Solar energy solutions for homes, industries, and large enterprises',
              'Long-term savings and protection from rising energy prices',
            ]}
          />
          <Offering
            icon={FileIcon}
            color="#2E8B3E"
            title="Food"
            paragraphs={[
              'Agrivoltaics supports farming beneath solar panels, creating a microclimate that enhances crop growth. With better water retention and reduced soil erosion, this approach ensures healthy yields even under challenging weather conditions. Our focus on sustainable farming guarantees food security while conserving resources.',
            ]}
            benefits={[
              'Higher crop yields through sustainable practices',
              'Efficient land use combining food and energy production',
              'Support for local farmers and agricultural communities',
            ]}
          />
        </div>
        <Gallery rows={ENERGY_FOOD_GALLERY} variant="energy" />
      </section>

      {/* Carbon credits */}
      <section style={{ ...SECTION, padding: '72px var(--gutter) 40px' }}>
        <div style={{ flex: '1 1 420px', maxWidth: 540, minWidth: 0 }}>
          <h2 style={H2}>Carbon Credits – A Pathway to Environmental Impact and Profitability</h2>
          <p style={LEAD}>
            Agrivoltaics offers a cutting-edge solution that merges agriculture and solar energy production, transforming
            land use for maximum efficiency. This dual-purpose approach allows you to generate renewable power while growing
            crops, ensuring sustainable benefits for both energy and food supply chains.
          </p>
          <Offering
            icon={CopyIcon}
            color="#1A8CFF"
            title="Carbon"
            paragraphs={[
              'We enable businesses, landowners, and individuals to earn carbon credits by adopting sustainable practices through agrivoltaic installations. Carbon credits represent a measurable reduction of CO₂ emissions, which can be traded in global markets, allowing you to offset emissions and contribute to climate goals.',
              'By integrating solar energy and sustainable farming, we help reduce carbon footprints while creating an opportunity for businesses to generate additional revenue. Organizations can purchase these credits to meet environmental regulations or corporate sustainability goals, turning climate responsibility into financial benefit.',
            ]}
            benefits={[
              'Earn tradable carbon credits for adopting eco-friendly practices',
              'Generate new revenue streams by selling credits on carbon markets',
              'Align your operations with global sustainability standards',
              'Strengthen your brand with green initiatives that appeal to customers',
            ]}
          />
        </div>
        <Gallery rows={CARBON_GALLERY} variant="carbon" />
      </section>

      {/* Closing statement */}
      <section style={{ boxSizing: 'border-box', maxWidth: 1180, margin: '0 auto', padding: '72px var(--gutter) 120px' }}>
        <h2
          style={{
            margin: 0,
            maxWidth: 900,
            fontWeight: 700,
            fontSize: 'clamp(26px, 4vw, 58px)',
            lineHeight: 1.45,
            letterSpacing: '-0.01em',
            color: '#1F2328',
          }}
        >
          With our tailor solution Let’s save the next generation
        </h2>
      </section>
    </div>
  );
}

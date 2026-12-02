import type { ComponentType, CSSProperties } from 'react';
import {
  cropBlueberry,
  cropCarrot,
  cropEggplant,
  cropGourd,
  cropLettuce,
  cropPotato,
  cropRadish,
  cropStrawberry,
  farmingHusbandry,
  farmingIntegratedCollage,
  farmingMedicinalPlants,
  farmingOrganic,
  farmingSheep,
  farmingTabletIllustration,
  heroFarming,
} from '@/assets/img';
import { BarnIcon, CowIcon, FocusIcon, SproutIcon, SunPanelIcon, WindIcon, type IconProps } from '@/assets/icons';
import PageHero from '@/components/sections/PageHero';
import Tag, { TAG_SM_BOLD } from '@/components/sections/Tag';
import { FeatureCardRow, type FeatureCardData } from '@/components/sections/FeatureCard';
import Lifecycle, { type LifecycleStepData } from '@/components/sections/Lifecycle';
import { usePageTitle } from '@/hooks/usePageTitle';

const OLIVE = '#7B9540';
const FOREST = '#1B4A1C';

const PRACTICES = [
  {
    image: farmingMedicinalPlants,
    alt: 'Hands cupping fresh medicinal herb leaves',
    ratio: '539 / 395',
    offset: 24,
    title: 'Medicinal Plants',
    text: 'We cultivate medicinal plants, providing natural health solutions and supporting wellness through herbs with proven therapeutic benefits.',
  },
  {
    image: farmingOrganic,
    alt: 'Farm workers tending rows of organic leafy crops',
    ratio: '540 / 439',
    offset: 0,
    title: 'Organic Farming',
    text: 'We grow crops without synthetic chemicals, using natural inputs to ensure healthy, chemical-free produce while promoting biodiversity and soil fertility.',
  },
  {
    image: farmingIntegratedCollage,
    alt: 'Collage of poultry, honeycomb, crop rows, a fish pond and cattle',
    ratio: '539 / 396',
    offset: 36,
    title: 'Integrated Farming',
    text: 'We integrate crops, livestock, and aquaculture, maximizing resource efficiency and minimizing waste, creating a balanced and sustainable farm ecosystem.',
  },
];

const HUSBANDRY: Array<{ icon: ComponentType<IconProps>; title: string; text: string }> = [
  {
    icon: FocusIcon,
    title: 'Increased pasture acres',
    text: 'You can increase the amount of pasture acres without buying or renting additional land or fencing infrastructure.',
  },
  {
    icon: CowIcon,
    title: 'Improved livestock health',
    text: 'Solar panels can provide shade for livestock during summer months and help decrease body temperatures.',
  },
  {
    icon: WindIcon,
    title: 'Reduced carbon footprint',
    text: 'Agrivoltaics can generate electrical energy for farmers while reducing the carbon footprint of the dairy operation.',
  },
];

const SHEEP_BENEFITS: FeatureCardData[] = [
  {
    icon: BarnIcon,
    title: 'Benefits for farmers',
    text: 'Sheep farming can provide an additional revenue stream for farmers. This can help farmers maintain or expand their operations, especially in times of economic stress.',
  },
  {
    icon: SunPanelIcon,
    title: 'Benefits for solar companies',
    text: 'Solar companies can save money on maintenance costs by using sheep instead of mowing the grass between panels.',
  },
  {
    icon: SproutIcon,
    title: 'Benefits for the environment',
    text: 'Agrivoltaics can reduce the environmental impacts of producing food and electricity. For example, sheep grazing can help sequester carbon and improve soil quality.',
  },
  {
    icon: FocusIcon,
    title: 'Benefits for the landscape',
    text: 'Sheep grazing can help maintain vegetation under and around solar panels',
  },
];

interface CropImage {
  src: string;
  alt: string;
  /** Natural width / height; also the flex-grow ratio within its row. */
  w: number;
  h: number;
}

const CROP_ROWS: Array<{ gap: number; rows: Array<{ gap: number; items: CropImage[] }> }> = [
  {
    gap: 30,
    rows: [
      {
        gap: 30,
        items: [
          { src: cropLettuce, alt: 'Rows of green lettuce', w: 416, h: 452 },
          { src: cropRadish, alt: 'Freshly harvested white radishes', w: 382, h: 452 },
        ],
      },
      {
        gap: 30,
        items: [
          { src: cropPotato, alt: 'Hands harvesting potatoes from soil', w: 536, h: 298 },
          { src: cropGourd, alt: 'Hands lifting a gourd among leaves', w: 267, h: 298 },
        ],
      },
    ],
  },
  {
    gap: 32,
    rows: [
      {
        gap: 31,
        items: [
          { src: cropStrawberry, alt: 'Ripe strawberries growing on plants', w: 537, h: 300 },
          { src: cropBlueberry, alt: 'Clusters of blueberries', w: 267, h: 300 },
        ],
      },
      {
        gap: 32,
        items: [
          { src: cropEggplant, alt: 'An eggplant hanging from its plant', w: 416, h: 452 },
          { src: cropCarrot, alt: 'Freshly pulled carrots', w: 382, h: 452 },
        ],
      },
    ],
  },
];

const LEFT_STEPS: LifecycleStepData[] = [
  {
    n: '1',
    label: 'Animal Husbandry Setup',
    color: OLIVE,
    text: 'Begin by establishing animal husbandry facilities, ensuring animals like cattle, sheep, or poultry are well cared for.',
  },
  {
    n: '3',
    label: 'Soil Enrichment',
    color: FOREST,
    text: 'The applied animal waste naturally decomposes, enhancing soil fertility and improving soil structure.',
  },
  {
    n: '5',
    label: 'Agricultural Planting',
    color: OLIVE,
    text: 'Begin planting crops in the enriched soil. The nutrients from the animal waste support healthy crop growth and better yields.',
  },
];

const RIGHT_STEPS: LifecycleStepData[] = [
  {
    n: '2',
    label: 'Animal Waste Utilization',
    color: FOREST,
    text: 'Directly use animal waste (manure and organic by-products) from the livestock as a natural fertilizer, spreading it onto the fields to enrich the soil.',
  },
  {
    n: '4',
    label: 'Healthy Soil Preparation',
    color: OLIVE,
    text: 'Allow the enriched soil to absorb the nutrients from the animal waste, preparing it for agricultural planting.',
  },
  {
    n: '6',
    label: 'Harvest & Soil Recovery',
    color: FOREST,
    text: 'Harvest crops while continuing animal husbandry. Use crop residues as animal feed, and repeat the cycle to maintain soil health and productivity. This sustainable cycle ensures an integrated and eco-friendly farming system.',
  },
];

const JAKARTA: CSSProperties = { fontFamily: 'var(--font-jakarta)', fontWeight: 700, color: '#0F1115' };
const POPPINS_WHITE: CSSProperties = { fontFamily: 'var(--font-poppins)', color: '#FFFFFF' };

export default function IntegratedFarming() {
  usePageTitle('Integrated Farming');

  return (
    <div className="page">
      <PageHero
        image={heroFarming}
        alt="Corn field at sunset above photos of cattle, fresh fish and a hen"
        title="Integrated Farming"
        background="#6a5a2a"
        padding="0 var(--gutter) 6%"
        titleStyle={{
          fontFamily: 'var(--font-poppins)',
          fontWeight: 600,
          fontSize: 'clamp(var(--title-min), 6vw, 84px)',
          textShadow: '0 2px 18px rgba(0,0,0,0.35)',
        }}
      />

      {/* Intro */}
      <section
        style={{
          boxSizing: 'border-box',
          maxWidth: 1280,
          margin: '0 auto',
          padding: '72px var(--gutter) 80px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '40px 56px',
        }}
      >
        <img
          src={farmingTabletIllustration}
          alt="Illustration of a farmer monitoring crops, livestock and solar panels on a tablet"
          style={{
            flex: '1 1 420px',
            maxWidth: 620,
            minWidth: 0,
            width: '100%',
            aspectRatio: '743 / 397',
            objectFit: 'contain',
            display: 'block',
          }}
        />
        <div style={{ flex: '1 1 360px', maxWidth: 520, minWidth: 0 }}>
          <h2 style={{ margin: '0 0 20px', ...JAKARTA, fontSize: 'clamp(24px, 2.2vw, 30px)', lineHeight: 1.5 }}>
            Integrated Farming for a Greener Future
          </h2>
          <p style={{ margin: 0, fontSize: 15, lineHeight: 1.75, color: '#55595E' }}>
            Integrating farming combines different agricultural practices, such as crop rotation, intercropping, and
            agroforestry, to optimize land use and enhance productivity. This method promotes the coexistence of crops and
            livestock, allowing for resource sharing and reducing dependency on chemical inputs. By fostering biodiversity
            and ecological balance, integrating farming practices leads to healthier ecosystems and improved yields.
          </p>
        </div>
      </section>

      {/* Practices */}
      <section style={{ background: '#7B9540', padding: '56px 0 72px' }}>
        <div style={{ boxSizing: 'border-box', maxWidth: 1360, margin: '0 auto', padding: '0 min(24px, var(--gutter))' }}>
          <h2
            style={{
              margin: '0 0 56px',
              textAlign: 'center',
              ...POPPINS_WHITE,
              fontWeight: 600,
              fontSize: 'clamp(28px, 3.2vw, 44px)',
              lineHeight: 1.2,
            }}
          >
            Innovative Practices for Sustainable Agriculture
          </h2>
          <div
            style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'flex-start', gap: '40px 24px' }}
          >
            {PRACTICES.map((p) => (
              <div
                key={p.title}
                className="practice-card"
                style={{ flex: '1 1 300px', maxWidth: 430, minWidth: 0, textAlign: 'center', marginTop: p.offset || undefined }}
              >
                <img
                  src={p.image}
                  alt={p.alt}
                  loading="lazy"
                  style={{
                    display: 'block',
                    boxSizing: 'border-box',
                    width: '100%',
                    aspectRatio: p.ratio,
                    objectFit: 'cover',
                    border: '5px solid #FFFFFF',
                    borderRadius: 12,
                  }}
                />
                <h3 style={{ margin: '16px 0 8px', ...POPPINS_WHITE, fontWeight: 600, fontSize: 26 }}>{p.title}</h3>
                <p style={{ margin: 0, ...POPPINS_WHITE, fontSize: 16, lineHeight: 1.55 }}>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Animal husbandry */}
      <section
        style={{
          boxSizing: 'border-box',
          maxWidth: 1280,
          margin: '0 auto',
          padding: '72px var(--gutter) 56px',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          gap: '40px 64px',
        }}
      >
        <div style={{ flex: '1 1 420px', maxWidth: 580, minWidth: 0 }}>
          <h2 style={{ margin: '0 0 12px', ...JAKARTA, fontSize: 'clamp(30px, 3vw, 42px)', lineHeight: 1.55 }}>
            Integrated Animal Husbandry
          </h2>
          <p style={{ margin: '0 0 28px', fontSize: 15, lineHeight: 1.7, color: '#55595E' }}>
            Animal husbandry is the care and breeding of livestock for human use, and is a branch of agriculture. In
            agrivoltaics, animal husbandry can involve raising livestock under solar panels. Agrivoltaics is the practice of
            growing crops, raising livestock, or building pollinator habitats under solar panels.
          </p>
          <img
            src={farmingHusbandry}
            alt="Illustration of a solar canopy over a farm with sheep and cattle"
            loading="lazy"
            style={{ display: 'block', width: '100%', aspectRatio: '741 / 272', objectFit: 'cover', borderRadius: 16 }}
          />
        </div>
        <div
          style={{
            flex: '1 1 380px',
            maxWidth: 520,
            minWidth: 0,
            display: 'flex',
            flexDirection: 'column',
            gap: 44,
            paddingTop: 32,
          }}
        >
          {HUSBANDRY.map(({ icon: Icon, title, text }) => (
            <div key={title} style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}>
              <span
                style={{
                  flex: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxSizing: 'border-box',
                  width: 68,
                  height: 68,
                  borderRadius: '50%',
                  border: '5px solid #7B9540',
                  borderTopColor: 'transparent',
                  transform: 'rotate(-30deg)',
                }}
              >
                <Icon size={30} color="#7B9540" style={{ transform: 'rotate(30deg)' }} />
              </span>
              <div>
                <h3 style={{ margin: '6px 0 8px', ...JAKARTA, fontSize: 18 }}>{title}</h3>
                <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: '#6A6F75' }}>{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Sheep farming */}
      <section
        style={{ boxSizing: 'border-box', maxWidth: 1280, margin: '0 auto', padding: '56px var(--gutter) 72px', textAlign: 'center' }}
      >
        <Tag style={{ ...TAG_SM_BOLD, padding: '5px 12px' }}>Powering Farms, Grazing Green.</Tag>
        <h2 style={{ margin: '12px 0 20px', ...JAKARTA, fontSize: 'clamp(30px, 3vw, 42px)' }}>Sheep Farming</h2>
        <p style={{ margin: '0 auto 40px', maxWidth: 900, fontSize: 16, lineHeight: 1.6, color: '#55595E' }}>
          Sheep farming is a common practice in agrivoltaics, which is the practice of using land for both agriculture and
          solar power generation. Sheep are a good choice for agrivoltaics because they can easily maneuver around and under
          solar panels, and they can eat many types of weeds and invasive plants.
        </p>
        <img
          src={farmingSheep}
          alt="Flock of sheep grazing beneath a long solar canopy"
          loading="lazy"
          style={{ display: 'block', width: '100%', aspectRatio: '1535 / 446', objectFit: 'cover', borderRadius: 20 }}
        />
        <FeatureCardRow className="sheep-benefits" cards={SHEEP_BENEFITS} style={{ gap: 20 }} />
      </section>

      {/* Crop gallery */}
      <section style={{ boxSizing: 'border-box', maxWidth: 1400, margin: '0 auto', padding: '48px min(20px, var(--gutter)) 72px' }}>
        <h2 style={{ margin: '0 0 24px', ...JAKARTA, fontSize: 'clamp(26px, 2.6vw, 38px)', lineHeight: 1.25 }}>
          Integrated Farming – Balancing Productivity And Sustainability
        </h2>
        <p
          style={{
            margin: '0 auto 40px',
            maxWidth: 1180,
            textAlign: 'center',
            fontSize: 15,
            lineHeight: 1.7,
            color: '#55595E',
          }}
        >
          Integrated farming systems prioritize the cultivation of a variety of crops to enhance biodiversity, improve soil
          health, and maximize productivity. This diversity helps create a balanced ecosystem. By integrating multiple crops,
          farmers can optimize resource use and ensure sustainable practices. Ultimately, integrated farming systems
          contribute to increased food security and improved livelihoods for farmers.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'clamp(12px, 3vw, 26px)' }}>
          {CROP_ROWS.map((col, ci) => (
            <div key={ci} style={{ flex: '1 1 520px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: `clamp(12px, 3vw, ${col.gap}px)` }}>
              {col.rows.map((row, ri) => (
                <div key={ri} style={{ display: 'flex', gap: `clamp(8px, 3vw, ${row.gap}px)`, minWidth: 0 }}>
                  {row.items.map((img) => (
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
                        borderRadius: 10,
                        display: 'block',
                      }}
                    />
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Lifecycle */}
      <section style={{ boxSizing: 'border-box', maxWidth: 1280, margin: '0 auto', padding: '48px var(--gutter) 80px' }}>
        <Lifecycle
          title="INTEGRATED FARMING"
          left={LEFT_STEPS}
          right={RIGHT_STEPS}
          stepGap={64}
          leftLabelAlign="right"
          hub={
            <span className="lifecycle__hub-title" style={{ lineHeight: 1.25 }}>
              INTEGRATED
              <br />
              FARMING
            </span>
          }
        />
      </section>

      {/* Closing statement */}
      <section
        style={{ boxSizing: 'border-box', maxWidth: 1280, margin: '0 auto', padding: '48px var(--gutter) 120px', textAlign: 'center' }}
      >
        <h2
          style={{
            margin: '0 auto',
            maxWidth: 860,
            fontWeight: 700,
            fontSize: 'clamp(26px, 4vw, 58px)',
            lineHeight: 1.45,
            letterSpacing: '-0.01em',
            color: '#1F2328',
          }}
        >
          Integrated Farming with a Purpose &amp; Building Sustainable Future
        </h2>
      </section>
    </div>
  );
}

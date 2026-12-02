import {
  heroSolar,
  solarGrassland,
  solarSheepPowerlines,
  solarSunrise,
  solarTechnician,
  solarVineyard,
} from '@/assets/img';
import { ArrowRightIcon, SparkLeftIcon, SparkRightIcon } from '@/assets/icons';
import Button from '@/components/common/Button';
import PageHero from '@/components/sections/PageHero';
import Tag, { TAG_SM } from '@/components/sections/Tag';
import SolarBenefitCards from '@/components/sections/SolarBenefitCards';
import Lifecycle, { type LifecycleStepData } from '@/components/sections/Lifecycle';
import CheckItem from '@/components/sections/CheckItem';
import { usePageTitle } from '@/hooks/usePageTitle';
import { ROUTES } from '@/utils/constants';

const OLIVE = '#7B9540';
const FOREST = '#1B4A1C';

const LEFT_STEPS: LifecycleStepData[] = [
  {
    n: '1',
    label: 'Identifying Land & Engaging Leaders',
    color: OLIVE,
    text: 'We begin by selecting suitable land for Solar projects, assessing sunlight exposure, environmental impact, and access to infrastructure. Collaboration with landowners, local leaders, and stakeholders ensures alignment with community goals.',
  },
  {
    n: '3',
    label: 'Purchasing',
    color: FOREST,
    text: 'Depending on the project’s needs, we secure the land through outright purchase, or joint ventures. These agreements provide the foundation for integrating agriculture with renewable energy.',
  },
  {
    n: '5',
    label: 'Power Generation',
    color: OLIVE,
    text: 'Installing solar panels on open land as a ground-mounted solar system, where sunlight can be captured efficiently. When sunlight hits the panels, the photovoltaic (PV) cells inside the solar panels convert sunlight into direct current (DC) electricity. This electricity flows through an inverter, which converts it into alternating current (AC), the form of electricity used in homes and the grid as Clean Energy.',
  },
];

const RIGHT_STEPS: LifecycleStepData[] = [
  {
    n: '2',
    label: 'Community & Local Clearance',
    color: FOREST,
    text: 'We work closely with local authorities and communities to obtain necessary permits and approvals. This phase involves transparent consultations to ensure the project benefits both the environment and local stakeholders.',
  },
  {
    n: '4',
    label: 'Eco-Innovation',
    color: OLIVE,
    text: 'Our engineers design the agrivoltaic layout, ensuring optimal solar panel placement without compromising crop growth. Sustainable infrastructure is built, including irrigation systems, energy storage, and soil regeneration efforts, preparing the land for long-term use.',
  },
  {
    n: '6',
    label: 'Operations & Maintenance',
    color: FOREST,
    text: 'Continuous monitoring ensures the health of the solar infrastructure. Regular maintenance, such as solar panel cleaning, equipment inspections.',
  },
];

const FINAL_STEP: LifecycleStepData = {
  n: '7',
  label: 'Resource Recovery',
  color: OLIVE,
  numColor: FOREST,
  text: 'At the end of the system’s life, we decommission the solar infrastructure, recycling materials wherever possible and the wildlife conservation, supporting long-term sustainability',
};

const SUPPLY = [
  { t: 'Power Farming Operations', d: 'Use solar energy to run irrigation pumps and farm equipment.' },
  { t: 'Supply Homes & Businesses', d: 'Provide reliable, clean power to the community.' },
  { t: 'Store Energy', d: 'Save excess energy in batteries to ensure uninterrupted power.' },
  { t: 'Sell power to the Grid', d: 'Earn revenue by exporting power to the grid.' },
  { t: 'Support Rural Communities', d: 'Bring electricity to remote areas and boost agricultural productivity.' },
];

const JAKARTA_H2 = {
  fontFamily: 'var(--font-jakarta)',
  fontWeight: 700,
  fontSize: 'clamp(30px, 3vw, 42px)',
  lineHeight: 1.15,
  color: '#14161F',
} as const;

export default function SolarPower() {
  usePageTitle('Solar Power');

  return (
    <div className="page">
      <PageHero
        image={heroSolar}
        alt="Solar panels under a bright blue sky with white clouds"
        title="Solar Power"
        background="#3d78c4"
        padding="clamp(16px, 5vw, 40px) var(--gutter) 0"
        titleStyle={{ fontWeight: 800, fontSize: 'clamp(var(--title-min), 6vw, 84px)', textShadow: '0 2px 18px rgba(0,0,0,0.35)' }}
      />

      {/* Intro */}
      <section
        style={{
          boxSizing: 'border-box',
          maxWidth: 1280,
          margin: '0 auto',
          padding: '64px var(--gutter) 80px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-start',
          gap: '40px 32px',
        }}
      >
        <div style={{ flex: '1 1 360px', minWidth: 0, maxWidth: 440, paddingTop: 20 }}>
          <h2
            style={{
              margin: '0 0 24px',
              fontWeight: 600,
              fontSize: 'clamp(26px, 2.4vw, 32px)',
              lineHeight: 1.4,
              color: '#0F1115',
            }}
          >
            Harnessing the Sun for a Sustainable Future
          </h2>
          <p style={{ margin: '0 0 32px', fontSize: 16, lineHeight: 1.65, color: '#55595E' }}>
            Solar power generation converts sunlight into electricity using photovoltaic (PV) cells, reducing reliance on
            fossil fuels and lowering greenhouse gas emissions. Panels can be installed on solar farms, making solar energy
            increasingly accessible. As technology improves and costs decline, it offers significant savings on energy bills
            and promotes energy independence. Investing in solar power supports a sustainable future while creating jobs in
            the renewable energy sector.
          </p>
          <Button to={ROUTES.solutions} size="lg">
            <span>Explore More</span>
            <ArrowRightIcon color="#FFFFFF" />
          </Button>
        </div>
        <div style={{ flex: '2 1 560px', minWidth: 0, display: 'flex', flexWrap: 'wrap', gap: 24, justifyContent: 'flex-end' }}>
          <div
            style={{
              flex: '1 1 260px',
              maxWidth: 360,
              minWidth: 0,
              boxSizing: 'border-box',
              background: '#7B9540',
              borderRadius: 20,
              padding: '14px 14px 28px',
            }}
          >
            <img
              src={solarTechnician}
              alt="Technician installing solar panels at sunset"
              style={{ display: 'block', width: '100%', aspectRatio: '373 / 362', objectFit: 'cover', borderRadius: 14 }}
            />
            <h3 style={{ margin: '20px 0 10px', fontSize: 15, fontWeight: 600, color: '#FFFFFF' }}>Solar panels</h3>
            <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: '#FFFFFF' }}>
              Solar power captures the energy of the sun and converts it into electricity, providing an eco-friendly and
              renewable alternative to fossil fuels.
            </p>
          </div>
          <img
            src={solarVineyard}
            alt="Elevated solar panels above vineyard rows"
            style={{
              flex: '1 1 280px',
              maxWidth: 420,
              minWidth: 0,
              width: '100%',
              aspectRatio: '491 / 603',
              objectFit: 'cover',
              borderRadius: 20,
              display: 'block',
            }}
          />
        </div>
      </section>

      {/* Lifecycle */}
      <section style={{ boxSizing: 'border-box', maxWidth: 1280, margin: '0 auto', padding: '24px var(--gutter) 80px' }}>
        <Lifecycle
          title="SOLAR POWER"
          left={LEFT_STEPS}
          right={RIGHT_STEPS}
          stepGap={56}
          leftLabelAlign="center"
          hub={<span className="lifecycle__hub-title">SOLAR POWER</span>}
          footer={FINAL_STEP}
        />
      </section>

      {/* Why choose solar */}
      <section
        style={{
          boxSizing: 'border-box',
          maxWidth: 1280,
          margin: '0 auto',
          padding: '48px var(--gutter) 64px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: '40px 48px',
        }}
      >
        <img
          src={solarSunrise}
          alt="Rows of solar panels on farmland at sunrise"
          loading="lazy"
          style={{
            flex: '1 1 420px',
            maxWidth: 620,
            minWidth: 0,
            width: '100%',
            aspectRatio: '727 / 638',
            objectFit: 'cover',
            borderRadius: 16,
            display: 'block',
          }}
        />
        <div style={{ flex: '1 1 380px', minWidth: 0 }}>
          <Tag style={TAG_SM}>Powering a Greener Future with Solar Energy</Tag>
          <h2 style={{ margin: '16px 0 28px', ...JAKARTA_H2 }}>Why Choose Solar Power?</h2>
          <p style={{ margin: '0 0 20px', fontSize: 16, lineHeight: 1.65, color: '#55595E' }}>
            In today’s world, addressing climate change has become more critical than ever. Solar power stands as one of the
            most promising solutions to combat the devastating effects of global warming and the excessive release of CO2
            into the atmosphere. By tapping into the sun’s abundant energy, we can drastically reduce our reliance on fossil
            fuels and create a cleaner, greener future.
          </p>
          <p style={{ margin: 0, fontSize: 16, lineHeight: 1.65, color: '#55595E' }}>
            Solar power not only generates clean, renewable energy but also plays a key role in environmental protection. It
            reduces harmful emissions, minimizes our carbon footprint, and preserves natural resources, offering a
            sustainable path forward for our planet. By adopting solar energy, we contribute to a healthier world and ensure
            a safer environment for future generations.
          </p>
        </div>
      </section>

      {/* Key benefits */}
      <section style={{ boxSizing: 'border-box', maxWidth: 1280, margin: '0 auto', padding: '32px var(--gutter) 72px' }}>
        <Tag style={{ padding: '6px 12px', borderRadius: 6, fontSize: 15, fontWeight: 600 }}>Unlocking the Power of the Sun</Tag>
        <h2 style={{ margin: '14px 0 28px', ...JAKARTA_H2 }}>The Key Benefits of Solar Energy</h2>
        <SolarBenefitCards />
      </section>

      {/* Contribution */}
      <section
        style={{
          background: '#E9EDC8',
          borderTop: '2px dashed #8A8F7A',
          borderBottom: '2px dashed #8A8F7A',
          padding: '56px 0 64px',
        }}
      >
        <div style={{ boxSizing: 'border-box', maxWidth: 1360, margin: '0 auto', padding: '0 var(--gutter)' }}>
          <div className="spark-heading">
            <SparkLeftIcon />
            <h2
              style={{
                margin: 0,
                textAlign: 'center',
                fontFamily: 'var(--font-jakarta)',
                fontWeight: 700,
                fontSize: 'clamp(22px, 3vw, 40px)',
                lineHeight: 1.2,
                color: '#14161F',
              }}
            >
              Our Contribution to Clean Energy
            </h2>
            <SparkRightIcon />
          </div>
          <p
            style={{
              margin: '0 auto 48px',
              maxWidth: 1180,
              textAlign: 'center',
              fontFamily: 'var(--font-noto)',
              fontSize: 16,
              lineHeight: 1.6,
              color: '#2C3036',
            }}
          >
            Our mission extends beyond providing renewable energy. We are dedicated to making a positive impact on the
            economy and the agricultural sector. By investing in solar power, we not only promote clean energy but also foster
            economic growth. Our solar projects create numerous job opportunities, driving local employment and boosting
            regional economies.
          </p>
          <div className="energy-split" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'stretch' }}>
            <div className="energy-split__copy" style={{ flex: '1 1 420px', minWidth: 0 }}>
              <h3 style={{ margin: '0 0 18px', fontWeight: 600, fontSize: 'clamp(22px, 2vw, 28px)', color: '#1F2328' }}>
                Solar Power to save the next generation
              </h3>
              <ul
                style={{
                  margin: 0,
                  paddingLeft: 20,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                  fontFamily: 'var(--font-noto)',
                  fontSize: 17,
                  lineHeight: 1.5,
                  color: '#2C3036',
                }}
              >
                <li>We provide low-cost energy through this solutions that benefit the entire community.</li>
                <li>
                  Our commitment to clean energy empowers communities, advances economic stability, and paves the way for a
                  more sustainable future.
                </li>
                <li>We join a movement toward green energy, economic prosperity, and a healthier environment for all.</li>
              </ul>
            </div>
            <img
              src={solarGrassland}
              alt="Solar array on grassland under a clear blue sky"
              loading="lazy"
              style={{
                flex: '1 1 420px',
                minWidth: 0,
                width: '100%',
                aspectRatio: '783 / 525',
                objectFit: 'cover',
                display: 'block',
              }}
            />
          </div>
        </div>
      </section>

      {/* Supply */}
      <section
        style={{
          boxSizing: 'border-box',
          maxWidth: 1280,
          margin: '0 auto',
          padding: '72px var(--gutter) 56px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '40px 56px',
        }}
      >
        <div style={{ flex: '1 1 420px', maxWidth: 560, minWidth: 0 }}>
          <Tag style={TAG_SM}>What We Do with Power Generation</Tag>
          <h2 style={{ margin: '16px 0 28px', ...JAKARTA_H2 }}>We supply power to community, corporates and Farming</h2>
          {SUPPLY.map((s, i) => (
            <CheckItem
              key={s.t}
              title={s.t}
              description={s.d}
              style={{ padding: '14px 0', borderBottom: i < SUPPLY.length - 1 ? '1px solid #B9BDB7' : 'none' }}
            />
          ))}
        </div>
        <img
          src={solarSheepPowerlines}
          alt="Solar farm beside power lines with sheep grazing"
          loading="lazy"
          style={{
            flex: '1 1 420px',
            maxWidth: 560,
            minWidth: 0,
            width: '100%',
            aspectRatio: '675 / 592',
            objectFit: 'cover',
            borderRadius: 16,
            display: 'block',
          }}
        />
      </section>

      {/* Closing statement */}
      <section
        style={{ boxSizing: 'border-box', maxWidth: 1280, margin: '0 auto', padding: '72px var(--gutter) 120px', textAlign: 'center' }}
      >
        <h2
          style={{
            margin: '0 auto',
            maxWidth: 900,
            fontWeight: 700,
            fontSize: 'clamp(26px, 4vw, 58px)',
            lineHeight: 1.45,
            letterSpacing: '-0.01em',
            color: '#1F2328',
          }}
        >
          Sustainability from Sun to Soil, Empowering a Greener Future Together
        </h2>
      </section>
    </div>
  );
}

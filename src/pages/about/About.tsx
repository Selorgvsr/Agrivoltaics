import type { CSSProperties } from 'react';
import {
  aboutAgrivoltaicsDiagram,
  aboutCropsUnderPanels,
  aboutFaqCleaning,
  aboutFaqEngineers,
  aboutFarmIllustration,
  aboutFarmerHoe,
  heroAbout,
} from '@/assets/img';
import Button from '@/components/common/Button';
import PageHero from '@/components/sections/PageHero';
import CheckItem from '@/components/sections/CheckItem';
import { usePageTitle } from '@/hooks/usePageTitle';
import { ROUTES } from '@/utils/constants';

const STRATEGIES = [
  {
    t: 'Dual-purpose land use',
    d: 'The primary benefit is maximizing land use by growing crops underneath solar panels, allowing farmers to produce both food and electricity on the same plot.',
  },
  {
    t: 'Microclimate modification',
    d: 'The shade from panels can help regulate temperature and reduce water evaporation, potentially benefiting crops in hot climates.',
  },
  {
    t: 'Panel design and installation',
    d: 'Choosing the right panel height and configuration to optimize light penetration for crops while maximizing energy production.',
  },
  {
    t: 'Crop rotation and management',
    d: 'Selecting crops that can adapt to the shaded conditions and managing pests and diseases under the panels.',
  },
  {
    t: 'Water usage',
    d: 'Monitoring and managing water requirements, considering potential impacts of reduced sunlight on evapotranspiration.',
  },
  {
    t: 'Environmental impact assessment',
    d: 'Analyzing the overall environmental footprint of an agrivoltaic system, including the energy used to manufacture and install panels, and comparing it to conventional farming practices.',
  },
  {
    t: 'Testing different crop combinations',
    d: 'Studying which crops perform best under various panel configurations and environmental conditions.',
  },
  {
    t: 'Impact on soil health',
    d: 'Investigating how agrivoltaic systems may affect soil quality and microbial activity.',
  },
  {
    t: 'Increased food security',
    d: 'By utilizing existing agricultural land for renewable energy production, agrivoltaics can contribute to food production while addressing energy demands.',
  },
  {
    t: 'Climate change mitigation',
    d: 'Reduces reliance on fossil fuels by generating clean electricity and potentially mitigating the impacts of extreme weather events on crops',
  },
  {
    t: 'Economic diversification',
    d: 'Provides farmers with a new revenue stream from selling electricity generated on their land',
  },
];

const NOTO_LIST: CSSProperties = {
  margin: 0,
  paddingLeft: 20,
  display: 'flex',
  flexDirection: 'column',
  gap: 6,
  fontFamily: 'var(--font-noto)',
  fontSize: 15,
  lineHeight: 1.55,
};

const CREAM_PANEL: CSSProperties = {
  flex: '1 1 420px',
  minWidth: 0,
  boxSizing: 'border-box',
  background: '#E9EDC8',
  margin: '10px 0',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
};

const PANEL_H3: CSSProperties = {
  margin: '0 0 16px',
  fontSize: 'clamp(24px, 2.2vw, 32px)',
  lineHeight: 1.2,
  color: '#1F2328',
};

const BRANCH_TEXT: CSSProperties = { margin: 0, fontSize: 17, lineHeight: 1.5, color: '#3A3F45' };

export default function About() {
  usePageTitle('About Us');

  return (
    <div className="page">
      <PageHero
        image={heroAbout}
        alt="Rows of solar panels across farmland at sunrise"
        title="About Us"
        background="#6b7f9c"
        padding="clamp(20px, 6vw, 60px) var(--gutter) 0"
        titleStyle={{
          fontWeight: 800,
          fontSize: 'clamp(var(--title-min), 6vw, 84px)',
          letterSpacing: '-0.01em',
          textShadow: '0 2px 16px rgba(0,0,0,0.25)',
        }}
      />

      {/* Importance */}
      <section style={{ boxSizing: 'border-box', maxWidth: 1280, margin: '0 auto', padding: '80px var(--gutter) 72px' }}>
        <h2
          style={{
            margin: '0 auto 72px',
            maxWidth: 760,
            textAlign: 'center',
            fontWeight: 600,
            fontSize: 'clamp(30px, 3.4vw, 46px)',
            lineHeight: 1.2,
            color: '#1F2328',
          }}
        >
          Agrivoltaics- Solar Power Growing Energy and Food Together
        </h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px 48px', alignItems: 'center' }}>
          <img
            src={aboutCropsUnderPanels}
            alt="Solar panels mounted above rows of leafy vegetables"
            style={{
              flex: '1 1 420px',
              minWidth: 0,
              width: '100%',
              maxWidth: 650,
              aspectRatio: '779 / 684',
              objectFit: 'cover',
              borderRadius: 16,
              display: 'block',
            }}
          />
          <div style={{ flex: '1 1 380px', minWidth: 0 }}>
            <h3
              style={{ margin: '0 0 28px', fontWeight: 400, fontSize: 'clamp(28px, 2.6vw, 38px)', lineHeight: 1.2, color: '#14161F' }}
            >
              Importance of Agrivoltaics
            </h3>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 18,
                fontFamily: 'var(--font-noto)',
                fontSize: 16,
                lineHeight: 1.65,
                color: '#4A4F55',
              }}
            >
              <p style={{ margin: 0 }}>
                Agrivoltaics plays a crucial role in maximizing land efficiency by enabling the simultaneous production of
                solar energy and agricultural crops. This dual-use approach supports sustainable energy generation while
                protecting crops from extreme weather conditions, improving yield, and reducing water evaporation. Farmers
                benefit economically by generating income from both agricultural products and solar power, promoting
                financial stability.
              </p>
              <p style={{ margin: 0 }}>
                Additionally, agrivoltaics contributes to environmental conservation by enhancing soil health, conserving
                water, and supporting biodiversity.
              </p>
              <p style={{ margin: 0 }}>
                It also strengthens community resilience by fostering local food and energy production, reducing dependence
                on external resources, and promoting a greener, more sustainable future.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Collaborative ventures */}
      <section style={{ background: '#7B9540', padding: '56px 0 64px' }}>
        <div style={{ boxSizing: 'border-box', maxWidth: 1360, margin: '0 auto', padding: '0 var(--gutter)' }}>
          <h2
            style={{
              margin: '0 0 14px',
              textAlign: 'center',
              fontWeight: 400,
              fontSize: 'clamp(28px, 2.6vw, 38px)',
              lineHeight: 1.2,
              color: '#FFFFFF',
            }}
          >
            Collaborative Ventures for a Sustainable Future
          </h2>
          <p
            style={{
              margin: '0 auto 40px',
              maxWidth: 900,
              textAlign: 'center',
              fontFamily: 'var(--font-noto)',
              fontSize: 15,
              lineHeight: 1.6,
              color: '#FFFFFF',
            }}
          >
            This initiative emphasizes the importance of strategic partnerships that drive innovation and sustainability. By
            fostering joint ventures, we leverage collective expertise and resources to restore and protect the land while
            boosting local economies. Our commitment to sustainable practices ensures that our efforts contribute to a
            healthier environment and a thriving community for generations to come.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap' }}>
            <img
              src={aboutFarmerHoe}
              alt="Farmer working the soil with a hoe"
              loading="lazy"
              style={{ flex: '1 1 420px', minWidth: 0, width: '100%', aspectRatio: '776 / 521', objectFit: 'cover', display: 'block' }}
            />
            <div style={{ ...CREAM_PANEL, padding: 'clamp(24px, 4vw, 40px) clamp(16px, 3.2vw, 32px)' }}>
              <h3 style={{ ...PANEL_H3, fontWeight: 400 }}>We buy Land or Make joint Venture</h3>
              <ul style={{ ...NOTO_LIST, color: '#2C3036' }}>
                <li>
                  Land ventures provide multiple pathways for implementing agrivoltaics through{' '}
                  <strong>outright purchase and joint ventures</strong>.
                </li>
                <li>
                  Outright purchase offers full control of the land, ensuring long-term integration of solar and agricultural
                  systems. Joint ventures enable collaboration with landowners, expanding opportunities for large-scale
                  agrivoltaic installations.
                </li>
                <li>
                  Each approach supports sustainable development by combining energy production with agriculture, driving
                  both environmental and economic benefits.
                </li>
              </ul>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap-reverse' }}>
            <div style={{ ...CREAM_PANEL, padding: 'clamp(24px, 3.6vw, 36px) clamp(16px, 3.2vw, 32px)' }}>
              <h3 style={{ ...PANEL_H3, fontWeight: 500 }}>Our Commitment to Sustainable Future</h3>
              <ul style={{ ...NOTO_LIST, color: '#555A5F' }}>
                <li>
                  Our mission prioritizes harnessing solar energy through agrivoltaics, a sustainable practice that combines
                  renewable energy production with agriculture. By integrating solar panels with farming, we optimize land
                  use, reduce carbon emissions, and conserve water, all while preserving natural resources.
                </li>
                <li>
                  This approach promotes biodiversity, improves soil health, and supports responsible land management, leading
                  to long-term environmental balance. Beyond ecological benefits, our initiatives drive local economic growth
                  by creating jobs, supporting small businesses, and fostering community development—ensuring both
                  environmental and economic sustainability for generations to come.
                </li>
              </ul>
            </div>
            <img
              src={aboutFarmIllustration}
              alt="Illustrated farm landscape with solar arrays, crops and grazing cattle at sunset"
              loading="lazy"
              style={{ flex: '1 1 420px', minWidth: 0, width: '100%', aspectRatio: '776 / 522', objectFit: 'cover', display: 'block' }}
            />
          </div>
        </div>
      </section>

      {/* Agrivoltaics branches */}
      <section
        style={{ boxSizing: 'border-box', maxWidth: 1280, margin: '0 auto', padding: '72px var(--gutter) 40px', textAlign: 'center' }}
      >
        <h2 style={{ margin: '0 0 16px', fontWeight: 700, fontSize: 'clamp(28px, 4vw, 56px)', lineHeight: 1.1, color: '#1F2328' }}>
          Agrivoltaics
        </h2>
        <p style={{ margin: '0 auto 28px', maxWidth: 1000, fontSize: 17, lineHeight: 1.5, color: '#3A3F45' }}>
          Our approach begins with generating renewable solar energy through carefully placed panels over agricultural land.
          This setup not only optimizes solar power production but also prepares the land for future agricultural and animal
          husbandry activities. This dual-use approach ensures efficient land utilization.
        </p>
        <img
          src={aboutAgrivoltaicsDiagram}
          alt="Diagram: agrivoltaics branches into solar power and integrated farming"
          loading="lazy"
          style={{ display: 'block', width: '100%', maxWidth: 766, height: 'auto', margin: '0 auto' }}
        />
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-around', gap: 40, marginTop: 24 }}>
          <div style={{ flex: '0 1 440px', minWidth: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
            <h3 style={{ margin: 0, fontWeight: 600, fontSize: 24, color: '#1F2328' }}>Solar Power</h3>
            <p style={BRANCH_TEXT}>
              Agrivoltaics efficiently generates clean energy by using solar panels installed over agricultural land. These
              panels harness sunlight to produce renewable electricity while minimizing land competition, contributing to
              sustainable and eco-friendly power solutions.
            </p>
            <Button to={ROUTES.solarPower}>See More</Button>
          </div>
          <div style={{ flex: '0 1 440px', minWidth: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
            <h3 style={{ margin: 0, fontWeight: 600, fontSize: 24, color: '#1F2328' }}>Integrated Farming</h3>
            <p style={BRANCH_TEXT}>
              Agrivoltaics enhances crop production by providing partial shade from solar panels, which helps regulate
              temperatures and reduce water loss. This creates a favorable microclimate, potentially improving crop growth,
              yield, and overall agricultural productivity.
            </p>
            <Button to={ROUTES.integratedFarming}>See More</Button>
          </div>
        </div>
      </section>

      {/* Dual-use strategies */}
      <section style={{ boxSizing: 'border-box', maxWidth: 1280, margin: '0 auto', padding: '72px var(--gutter) 80px' }}>
        <h2
          style={{
            margin: '0 0 48px',
            maxWidth: 1180,
            fontWeight: 600,
            fontSize: 'clamp(30px, 3.4vw, 46px)',
            lineHeight: 1.12,
            color: '#2B2F33',
          }}
        >
          Dual-Use Strategies: Enhancing Sustainability Through Agrivoltaics
        </h2>
        {STRATEGIES.map((s) => (
          <CheckItem
            key={s.t}
            title={s.t}
            description={s.d}
            style={{ padding: '16px 0', borderBottom: '1px solid #B9BDB7', maxWidth: 1170 }}
          />
        ))}
      </section>

      {/* FAQ call-to-action */}
      <section className="faq-band">
        <img
          src={aboutFaqEngineers}
          alt="Engineers inspecting a wind and solar site"
          loading="lazy"
          style={{ flex: '0 1 330px', minWidth: 0, width: '100%', maxWidth: 330, height: 'auto', display: 'block' }}
        />
        <div
          style={{
            flex: '1 1 340px',
            minWidth: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            padding: '0 24px',
          }}
        >
          <h2
            style={{
              margin: '0 0 24px',
              maxWidth: 360,
              fontWeight: 400,
              fontSize: 'clamp(38px, 4vw, 58px)',
              lineHeight: 1.05,
              color: '#0F1115',
            }}
          >
            Frequently asked Questions
          </h2>
          <p style={{ margin: '0 0 28px', maxWidth: 360, fontSize: 16, lineHeight: 1.7, color: '#3A3F45' }}>
            Curious about us or our solar farms? Click here to discover answers to common questions about our solar projects,
            along with facts, videos, and more insights!
          </p>
          <Button to={ROUTES.contact} size="pill">
            Get started
          </Button>
        </div>
        <img
          src={aboutFaqCleaning}
          alt="Close-up of a technician cleaning solar panels"
          loading="lazy"
          style={{ flex: '0 1 322px', minWidth: 0, width: '100%', maxWidth: 322, height: 'auto', display: 'block' }}
        />
      </section>
    </div>
  );
}

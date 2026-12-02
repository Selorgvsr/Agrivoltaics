import {
  heroProjects,
  partnerIcar,
  partnerTnpdcl,
  projectsKavel,
  projectsPmKusum,
  projectsSiteGrass,
  projectsSiteRedSoil,
  projectsSiteWide,
  projectsVideoStill,
} from '@/assets/img';
import { MapPinBadgeIcon, NetworkIcon, RenewablePowerIcon, SolarStandIcon } from '@/assets/icons';
import PageHero from '@/components/sections/PageHero';
import { FeatureCardRow, type FeatureCardData } from '@/components/sections/FeatureCard';
import { usePageTitle } from '@/hooks/usePageTitle';

const FACTS: FeatureCardData[] = [
  {
    icon: SolarStandIcon,
    iconStroke: 1.3,
    title: '20 Acres',
    text: 'Spanning 20 acres, our project provides ample space for integrated farming and renewable energy infrastructure, ensuring sustainable land use while supporting both agriculture and clean power generation.',
  },
  {
    icon: RenewablePowerIcon,
    title: '4 MW power',
    text: 'Our 4 MW solar power facility harnesses the sun’s energy to generate nearly 4 gigawatt hours of clean electricity annually, significantly reducing carbon emissions and powering local communities and businesses',
  },
  {
    icon: NetworkIcon,
    title: 'Integrated farming',
    text: 'By adopting integrated farming practices, we combine organic cultivation with renewable energy, promoting biodiversity, soil health, and efficient resource use for a resilient and eco-friendly agricultural ecosystem.',
  },
];

const PM_KUSUM = [
  {
    term: 'Dual Land Use:',
    text: 'Agrivoltaics technology enables simultaneous solar power generation and agricultural cultivation on the same land, maximizing productivity and income.',
  },
  {
    term: 'Government Support',
    text: ': The Ministry of New and Renewable Energy (MNRE) and the Ministry of Agriculture & Farmers Welfare (MoA&FW) are actively promoting schemes like PM-KUSUM and PM Surya Ghar: Muft Bijli Yojana to support clean energy in agriculture and enabling farmer to sell DISCOMs.',
  },
  {
    term: 'Farmer Empowerment',
    text: ': These initiatives aim to enhance energy access for farmers, ensuring both food and energy security, and improving rural livelihoods.',
  },
  {
    term: 'Community Engagement:',
    text: 'Field visits and interactions with local farmers provide valuable insights into the transformative impact of solar energy on rural communities.',
  },
];

export default function Projects() {
  usePageTitle('Projects');

  return (
    <div className="page">
      <PageHero
        image={heroProjects}
        alt="Aerial view of a large solar farm in a valley ringed by hills"
        title="Projects"
        background="#4d5a6b"
        padding="0 var(--gutter) 4%"
        titleStyle={{ fontWeight: 800, fontSize: 'clamp(var(--title-min), 6vw, 84px)', textShadow: '0 2px 18px rgba(0,0,0,0.35)' }}
      />

      {/* About the project */}
      <section style={{ boxSizing: 'border-box', maxWidth: 1280, margin: '0 auto', padding: '64px var(--gutter) 40px' }}>
        <img
          src={projectsKavel}
          alt="The Kavel"
          style={{ display: 'block', width: '100%', maxWidth: 410, height: 'auto', margin: '0 auto 40px' }}
        />
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '40px 32px' }}>
          <div style={{ flex: '1 1 400px', maxWidth: 590, minWidth: 0 }}>
            <h2
              style={{
                margin: '0 0 16px',
                fontWeight: 600,
                fontSize: 'clamp(28px, 2.6vw, 36px)',
                lineHeight: 1.2,
                color: '#1F2328',
              }}
            >
              About our agrivoltics project
            </h2>
            <p
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                margin: '0 0 20px',
                fontFamily: 'var(--font-poppins)',
                fontWeight: 500,
                fontSize: 17,
                color: '#2C3036',
              }}
            >
              <MapPinBadgeIcon style={{ flex: 'none' }} />
              Panavayal, Sivagangai, Tamil Nadu.
            </p>
            <p style={{ margin: 0, fontSize: 'clamp(16px, 1.6vw, 20px)', lineHeight: 1.6, color: '#6A6F75' }}>
              Our pioneering project in Tamil Nadu reconnects people with nature by combining clean energy and organic
              cultivation, fostering responsibility for the environment. By empowering local communities through sustainable
              work, we nurture both human wellbeing and the land. This initiative sets a new benchmark for holistic rural
              development, showing that caring for nature and ourselves go hand in hand. Join us in building a future where
              people and nature thrive together.
            </p>
          </div>
          <div style={{ flex: '1 1 400px', maxWidth: 620, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <img
              src={projectsSiteWide}
              alt="Open project land under a blue sky at Panavayal"
              style={{ display: 'block', width: '100%', aspectRatio: '751 / 267', objectFit: 'cover', borderRadius: 6 }}
            />
            <div style={{ display: 'flex', gap: 8 }}>
              <img
                src={projectsSiteGrass}
                alt="Flat grassland at the project site"
                style={{ flex: '1 1 0', minWidth: 0, aspectRatio: '372 / 267', objectFit: 'cover', borderRadius: 6, display: 'block' }}
              />
              <img
                src={projectsSiteRedSoil}
                alt="Red-soil field at the project site"
                style={{ flex: '1 1 0', minWidth: 0, aspectRatio: '372 / 267', objectFit: 'cover', borderRadius: 6, display: 'block' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key facts */}
      <section style={{ boxSizing: 'border-box', maxWidth: 1040, margin: '0 auto', padding: '56px var(--gutter) 24px' }}>
        <FeatureCardRow cards={FACTS} size="lg" style={{ justifyContent: 'center', gap: '24px 38px' }} />
      </section>

      {/* Partners */}
      <section style={{ boxSizing: 'border-box', maxWidth: 1280, margin: '0 auto', padding: '40px var(--gutter) 32px', textAlign: 'center' }}>
        <h2
          style={{
            margin: '0 0 32px',
            fontWeight: 700,
            fontSize: 'clamp(28px, 4vw, 60px)',
            lineHeight: 1.15,
            letterSpacing: '-0.01em',
            color: '#1F2328',
          }}
        >
          In collaboration with
        </h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: '24px 48px' }}>
          <img
            src={partnerTnpdcl}
            alt="Tamilnadu Power Distribution Corporation Limited (TNPDCL)"
            loading="lazy"
            style={{ display: 'block', width: '100%', maxWidth: 450, height: 'auto' }}
          />
          <img
            src={partnerIcar}
            alt="Indian Council of Agricultural Research, Ministry of Agriculture and Farmers Welfare"
            loading="lazy"
            style={{ display: 'block', width: '100%', maxWidth: 383, height: 'auto' }}
          />
        </div>
      </section>

      {/* Video */}
      <section style={{ boxSizing: 'border-box', maxWidth: 1310, margin: '0 auto', padding: '24px var(--gutter) 56px' }}>
        <img
          src={projectsVideoStill}
          alt="Wide view of the project land before installation"
          loading="lazy"
          style={{ display: 'block', width: '100%', aspectRatio: '1476 / 593', objectFit: 'cover', borderRadius: 12 }}
        />
        <p style={{ margin: '24px 6px 0', fontSize: 'clamp(16px, 1.6vw, 20px)', lineHeight: 1.6, color: '#6A6F75' }}>
          The above video showcases our journey of turning sunlight into power and soil into sustenance. Watch how we harness
          solar energy to fuel a future that&apos;s green, clean, and self-sustained. From powering our systems to nurturing
          crops through integrated farming, this is innovation rooted in nature. A smarter cycle, a brighter tomorrow.
        </p>
      </section>

      {/* PM-KUSUM */}
      <section
        style={{
          boxSizing: 'border-box',
          maxWidth: 1280,
          margin: '0 auto',
          padding: '56px var(--gutter) 140px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-start',
          gap: '40px 36px',
        }}
      >
        <img
          src={projectsPmKusum}
          alt="Farmer harvesting leafy crops beneath elevated solar panels"
          loading="lazy"
          style={{
            flex: '1 1 420px',
            maxWidth: 610,
            minWidth: 0,
            width: '100%',
            aspectRatio: '731 / 833',
            objectFit: 'cover',
            borderRadius: 6,
            display: 'block',
          }}
        />
        <div style={{ flex: '1 1 400px', maxWidth: 620, minWidth: 0 }}>
          <h2
            style={{
              margin: '0 0 12px',
              fontFamily: 'var(--font-jakarta)',
              fontWeight: 700,
              fontSize: 'clamp(30px, 3vw, 40px)',
              lineHeight: 1.2,
              color: '#1F2328',
            }}
          >
            Powered by Progress: PM-KUSUM Scheme Agrivoltaics
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 28, fontSize: 18, lineHeight: 1.65, color: '#2C3036' }}>
            {PM_KUSUM.map((item) => (
              <p key={item.term} style={{ margin: 0 }}>
                <strong style={{ fontWeight: 600, color: '#14161F' }}>{item.term}</strong>
                {item.text.startsWith(':') ? item.text : ` ${item.text}`}
              </p>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

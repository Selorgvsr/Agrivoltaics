import { heroLand, landNextSteps, landTerracedFields } from '@/assets/img';
import { CopyIcon, DeviceIcon, FileIcon } from '@/assets/icons';
import PageHero from '@/components/sections/PageHero';
import Tag, { TAG_SM, TAG_SM_BOLD } from '@/components/sections/Tag';
import SolarBenefitCards from '@/components/sections/SolarBenefitCards';
import IconDot from '@/components/sections/IconDot';
import { usePageTitle } from '@/hooks/usePageTitle';

const JV_POINTS = [
  { icon: CopyIcon, color: '#1A8CFF', text: 'Landowners with expertise take the lead in farming operations' },
  { icon: DeviceIcon, color: '#F5B623', text: 'Partners contribute financially, with profits shared based on agreements.' },
  { icon: FileIcon, color: '#2E8B3E', text: 'We support with technology, market access, and operational guidance.' },
];

export default function LandPartnership() {
  usePageTitle('Land Partnership');

  return (
    <div className="page">
      <PageHero
        image={heroLand}
        alt="Green hills and a river at sunset with sun rays"
        background="#5d6b3a"
      />

      {/* Requirements */}
      <section style={{ boxSizing: 'border-box', maxWidth: 1280, margin: '0 auto', padding: '72px var(--gutter) 40px' }}>
        <Tag style={{ ...TAG_SM_BOLD, letterSpacing: '0.02em' }}>GET STARTED IN MINUTE</Tag>
        <h2
          style={{
            margin: '16px 0 28px',
            fontFamily: 'var(--font-jakarta)',
            fontWeight: 700,
            fontSize: 'clamp(28px, 3vw, 40px)',
            lineHeight: 1.2,
            color: '#14161F',
          }}
        >
          Is your property aligned with our requirements ?
        </h2>
        <SolarBenefitCards tinted />
      </section>

      {/* Purchase models */}
      <section
        style={{ boxSizing: 'border-box', maxWidth: 1280, margin: '0 auto', padding: '48px var(--gutter) 64px', textAlign: 'center' }}
      >
        <Tag style={{ padding: '5px 16px', borderRadius: 4, fontSize: 15, fontWeight: 700 }}>OUR IDEA STARTS HERE</Tag>
        <h2
          style={{
            margin: '8px 0 40px',
            fontWeight: 700,
            fontSize: 'clamp(28px, 4vw, 54px)',
            lineHeight: 1.1,
            letterSpacing: '-0.01em',
            color: '#1F2328',
          }}
        >
          Let’s together create an impact
        </h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '40px 64px' }}>
          <div style={{ flex: '0 1 470px', minWidth: 0, paddingTop: 18 }}>
            <h3 style={{ margin: '0 0 28px', fontWeight: 600, fontSize: 22, color: '#1F2328' }}>Outright Purchase</h3>
            <p style={{ margin: 0, fontSize: 17, lineHeight: 1.5, color: '#3A3F45' }}>
              In this model, the buyer acquires complete ownership of the land by purchasing it outright. It provides full
              control over the property, allowing the owner to develop, resell, or lease it without restrictions. This is
              ideal for those seeking long-term investments and direct asset control.
            </p>
          </div>
          <div style={{ flex: '0 1 470px', minWidth: 0 }}>
            <h3 style={{ margin: '0 0 28px', fontWeight: 600, fontSize: 22, color: '#1F2328' }}>Joint Venture (JV)</h3>
            <p style={{ margin: 0, fontSize: 17, lineHeight: 1.5, color: '#3A3F45' }}>
              A joint venture involves collaboration between landowners and investors or developers to develop the land.
              Both parties share resources, risks, and profits, leveraging each other’s expertise. This option is ideal for
              large-scale projects such as real estate developments or agricultural ventures, promoting shared growth and
              minimizing individual risk.
            </p>
          </div>
        </div>
      </section>

      {/* Joint venture farming */}
      <section
        style={{
          boxSizing: 'border-box',
          maxWidth: 1280,
          margin: '0 auto',
          padding: '48px var(--gutter) 56px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '40px 56px',
        }}
      >
        <div style={{ flex: '1 1 420px', maxWidth: 560, minWidth: 0 }}>
          <Tag style={TAG_SM}>Partner works</Tag>
          <h2
            style={{
              margin: '12px 0 20px',
              fontFamily: 'var(--font-jakarta)',
              fontWeight: 600,
              fontSize: 'clamp(28px, 2.8vw, 38px)',
              lineHeight: 1.15,
              color: '#14161F',
            }}
          >
            Partnership in Farming –<br />
            Joint Ventures
          </h2>
          <p style={{ margin: '0 0 12px', fontSize: 15, lineHeight: 1.6, color: '#55595E' }}>
            We offer a Joint Venture Farming model designed to empower landowners and individuals passionate about
            agriculture. If you’re a landowner with farming expertise, we provide an opportunity for you to cultivate your
            land and maximize its potential through a collaborative approach.
          </p>
          <p style={{ margin: '0 0 16px', fontSize: 15, lineHeight: 1.6, color: '#55595E' }}>
            Our Joint Venture model allows experienced farmers and investors to come together, sharing resources, skills,
            and profits. Landowners who wish to actively farm can manage operations, while others interested in
            participating can join as partners. This structure promotes efficient land use, sustainable farming practices,
            and shared financial growth.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            {JV_POINTS.map((p) => (
              <div key={p.text} style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                <IconDot icon={p.icon} color={p.color} />
                <p
                  style={{
                    margin: 0,
                    fontFamily: 'var(--font-jakarta)',
                    fontWeight: 600,
                    fontSize: 16,
                    lineHeight: 1.4,
                    color: '#14161F',
                  }}
                >
                  {p.text}
                </p>
              </div>
            ))}
          </div>
        </div>
        <img
          src={landTerracedFields}
          alt="Terraced green fields bordered by forest"
          loading="lazy"
          style={{
            flex: '1 1 420px',
            maxWidth: 560,
            minWidth: 0,
            width: '100%',
            aspectRatio: '675 / 593',
            objectFit: 'cover',
            borderRadius: 16,
            display: 'block',
          }}
        />
      </section>

      {/* What's next */}
      <section
        style={{ boxSizing: 'border-box', maxWidth: 1280, margin: '0 auto', padding: '56px var(--gutter) 40px', textAlign: 'center' }}
      >
        <h2
          style={{
            margin: '0 auto 28px',
            maxWidth: 920,
            fontWeight: 700,
            fontSize: 'clamp(32px, 3.6vw, 50px)',
            lineHeight: 1.2,
            letterSpacing: '-0.01em',
            color: '#1F2328',
          }}
        >
          What’s next after purchasing or joint venture of land
        </h2>
        <p style={{ margin: '0 auto 40px', maxWidth: 920, fontSize: 17, lineHeight: 1.6, color: '#3A3F45' }}>
          Once the land is acquired, we maximize its potential by implementing agrivoltaic, a sustainable practice that
          combines agriculture with solar power generation. This dual-use approach ensures both energy production and crop
          cultivation, promoting environmental conservation and long-term profitability.
        </p>
        <img
          src={landNextSteps}
          alt="Step 01: crops planted in prepared soil; step 02: solar panels installed on the land"
          loading="lazy"
          style={{ display: 'block', width: '100%', maxWidth: 1125, height: 'auto', margin: '0 auto' }}
        />
      </section>

      {/* Closing statement */}
      <section
        style={{ boxSizing: 'border-box', maxWidth: 1280, margin: '0 auto', padding: '72px var(--gutter) 120px', textAlign: 'center' }}
      >
        <h2
          style={{
            margin: 0,
            fontWeight: 700,
            fontSize: 'clamp(26px, 4vw, 58px)',
            lineHeight: 1.45,
            letterSpacing: '-0.01em',
            color: '#1F2328',
          }}
        >
          The Future of Land Use-solar power and Integrated farming
        </h2>
      </section>
    </div>
  );
}

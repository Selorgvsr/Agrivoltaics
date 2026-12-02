import { heroAbout } from '@/assets/img';
import PageHero from '@/components/sections/PageHero';
import { usePageTitle } from '@/hooks/usePageTitle';

const TERMS = [
  {
    h: 'Regulatory Compliance',
    p: 'The project must comply with all applicable central and state government regulations related to solar energy, agriculture, land use, and environmental protection. This includes adherence to guidelines from ministries such as the Ministry of Agriculture & Farmers Welfare and the Ministry of New and Renewable Energy (MNRE)',
  },
  {
    h: 'Land Use and Ownership',
    p: 'Clear ownership and usage rights of the land must be established upfront, ensuring that agricultural activities continue alongside solar power generation without compromising crop yields  The website should clarify that agrivoltaics respects land tenure and promotes cooperative models between farmers and developers.',
  },
  {
    h: 'Agricultural Continuity',
    p: 'The agrivoltaic system design must prioritize sustaining agricultural productivity, including limits on solar panel coverage to ensure adequate sunlight for crops. The website should emphasize that farming activities will not be significantly degraded by the solar installation',
  },
  {
    h: 'Data and Reporting',
    p: 'Periodic reporting on crop cultivation, system maintenance, and environmental impact may be required. The website should inform users about commitments to transparency and continuous monitoring to optimize agrivoltaic performance',
  },
  {
    h: 'Stakeholder Collaboration',
    p: 'The project encourages collaboration between farmers, developers, and government agencies. The website should outline roles and responsibilities, highlighting partnership models that balance agricultural and energy production interests',
  },
  {
    h: 'Innovation and Adaptation',
    p: 'The website should mention that agrivoltaics is an evolving field, and designs or operational practices may adapt based on ongoing feedback from stakeholders and technological advances',
  },
  {
    h: 'Legal and Financial Disclaimers',
    p: 'The website should include disclaimers regarding investment risks, regulatory changes, and the need for users to conduct their own due diligence before participation. It should also clarify that the website is for informational purposes and does not guarantee project success or financial returns.',
  },
  {
    h: 'Privacy and Data Protection',
    p: 'The website must comply with India’s data protection laws, ensuring user data confidentiality and secure handling of any personal or project-related information submitted through the site.',
  },
];

const LEGAL = '#2A3F6B';

export default function Terms() {
  usePageTitle('Terms & Conditions');

  return (
    <div className="page page--legal">
      <PageHero
        image={heroAbout}
        alt="Rows of solar panels across farmland at sunrise"
        title="Terms & Conditions"
        background="#6b7f9c"
        padding="clamp(20px, 6vw, 60px) var(--gutter) 0"
        titleStyle={{
          fontFamily: 'var(--font-inter)',
          fontWeight: 800,
          fontSize: 'clamp(var(--title-min), 6vw, 84px)',
          textShadow: '0 2px 16px rgba(0,0,0,0.25)',
        }}
      />

      <section style={{ boxSizing: 'border-box', maxWidth: 1280, margin: '0 auto', padding: '64px var(--gutter) 140px' }}>
        <h2 style={{ margin: '0 0 18px', fontWeight: 700, fontSize: 26, color: LEGAL }}>Terms of Service</h2>
        <p style={{ margin: '0 0 24px', fontSize: 16, color: LEGAL }}>Effective Date: May 29, 2025</p>
        <p style={{ margin: '0 0 20px', maxWidth: 1160, fontSize: 16, lineHeight: 1.6, color: LEGAL }}>
          Please read this Terms of Service (&quot;Terms,&quot; &quot;Terms of Service&quot;) carefully before using our
          website (the &quot;Website&quot;) operated by us (&quot;us,&quot; &quot;we,&quot; &quot;our&quot;) as this Terms
          of Service contains important information regarding limitations of our liability. Your access to and use of this
          Website is conditional upon your acceptance of and compliance with these Terms. These Terms apply to everyone,
          including but not limited to visitors, users and others, who wish to access and use the Website.
        </p>
        <p style={{ margin: '0 0 48px', maxWidth: 1160, fontSize: 16, lineHeight: 1.6, color: LEGAL }}>
          By accessing or using the Website, you agree to be bound by these Terms. If you disagree with any part of the
          Terms, then you do not have our permission to access or use the Website.
        </p>
        <ol
          style={{
            margin: '0 0 56px',
            paddingLeft: 36,
            display: 'flex',
            flexDirection: 'column',
            gap: 28,
            fontSize: 'clamp(20px, 2.1vw, 26px)',
            fontWeight: 700,
            color: LEGAL,
          }}
        >
          {TERMS.map((t) => (
            <li key={t.h} style={{ paddingLeft: 6 }}>
              <h3 style={{ margin: '0 0 12px', fontSize: 'clamp(20px, 2.1vw, 26px)', fontWeight: 700, color: LEGAL }}>{t.h}</h3>
              <p style={{ margin: '0 0 0 -10px', maxWidth: 1130, fontSize: 16, fontWeight: 400, lineHeight: 1.75, color: LEGAL }}>
                {t.p}
              </p>
            </li>
          ))}
        </ol>
        <h2 style={{ margin: '0 0 18px', fontWeight: 700, fontSize: 26, color: LEGAL }}>Changes to Terms of Service</h2>
        <p style={{ margin: 0, maxWidth: 1160, fontSize: 16, lineHeight: 1.6, color: LEGAL }}>
          We reserve the right to make changes to these Terms of Service at any time. We will notify you immediately of making
          any changes to these Terms of Service by posting the updated terms of service to this website.
        </p>
      </section>
    </div>
  );
}

import type { CSSProperties } from 'react';
import { heroAbout } from '@/assets/img';
import PageHero from '@/components/sections/PageHero';
import { usePageTitle } from '@/hooks/usePageTitle';

const SECTIONS: Array<{ title: string; points: string[] }> = [
  {
    title: 'Information We Collect',
    points: [
      'The website collects personal information such as names, email addresses, company names, phone numbers, and any data users voluntarily submit through contact forms, registrations, or downloads.',
      'Technical data like IP addresses and cookies may also be collected automatically to ensure website functionality and security.',
    ],
  },
  {
    title: 'Purpose of Data Use',
    points: [
      'Personal data is used to provide services (e.g., sending newsletters, participation certificates, or requested documents).',
      'It helps improve website performance, maintain security, and analyze user interactions to enhance user experience.',
      'Data may be used for marketing communications, with user consent, to share updates about agrivoltaics projects and related events.',
    ],
  },
  {
    title: 'Data Storage and Security',
    points: [
      'User data is stored securely on servers located in India or with trusted third-party providers compliant with data protection standards.',
      'Reasonable technical and organizational measures are implemented to prevent unauthorized access, loss, or misuse of data.',
    ],
  },
  {
    title: 'User Rights',
    points: [
      'Users have the right to access, correct, or delete their personal data.',
      'They can object to data processing for marketing purposes and withdraw consent at any time.',
      'The website should provide clear instructions on how users can exercise these rights.',
    ],
  },
  {
    title: 'Cookies and Tracking',
    points: [
      'The website uses cookies to enhance user experience and for analytics.',
      'Users should be informed about cookie usage and given options to manage cookie preferences.',
    ],
  },
  {
    title: 'Third-Party Sharing',
    points: [
      'Personal data is not sold but may be shared with trusted service providers or partners involved in project delivery, under strict confidentiality agreements.',
      'Links to external sites are provided with disclaimers that the website is not responsible for their privacy practices.',
    ],
  },
  {
    title: 'Legal Compliance',
    points: [
      'The policy complies with India’s Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011, and aligns with global standards like GDPR where applicable.',
      'It includes provisions for handling data breaches and responding to legal requests.',
    ],
  },
  {
    title: 'Consent and Updates',
    points: [
      'By using the website, users consent to the privacy practices described.',
      'The policy may be updated periodically, with changes posted on the website, and users encouraged to review it regularly.',
    ],
  },
];

const LEGAL = '#2A3F6B';
const BULLETS: CSSProperties = {
  margin: 0,
  paddingLeft: 28,
  display: 'flex',
  flexDirection: 'column',
  gap: 8,
  fontSize: 17,
  fontWeight: 400,
  lineHeight: 1.6,
  color: LEGAL,
};

export default function PrivacyPolicy() {
  usePageTitle('Privacy Policy');

  return (
    <div className="page page--legal">
      <PageHero
        image={heroAbout}
        alt="Rows of solar panels across farmland at sunrise"
        title="Privacy Policy"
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
        <h2 style={{ margin: '0 0 20px', fontWeight: 700, fontSize: 26, color: LEGAL }}>Privacy Policy</h2>
        <p style={{ margin: '0 0 40px', fontSize: 15, color: LEGAL }}>Effective Date: May 29, 2025</p>
        <p style={{ margin: '0 0 48px', maxWidth: 1160, fontSize: 15, lineHeight: 1.6, color: LEGAL }}>
          Thank you for visiting our website dedicated to agrivoltaics projects in India. We are committed to protecting
          your privacy and handling your personal information responsibly and transparently. This Privacy Policy outlines
          how we collect, use, share, and protect your information in compliance with Indian law.
        </p>
        <ol
          style={{
            margin: 0,
            paddingLeft: 36,
            display: 'flex',
            flexDirection: 'column',
            gap: 32,
            fontSize: 'clamp(20px, 2.15vw, 27px)',
            fontWeight: 700,
            color: LEGAL,
          }}
        >
          {SECTIONS.map((s) => (
            <li key={s.title} style={{ paddingLeft: 6 }}>
              <h3 style={{ margin: '0 0 14px', fontSize: 'clamp(20px, 2.15vw, 27px)', fontWeight: 700, color: LEGAL }}>{s.title}</h3>
              <ul style={BULLETS}>
                {s.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

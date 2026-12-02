import Button from '@/components/common/Button';
import { usePageTitle } from '@/hooks/usePageTitle';
import { ROUTES } from '@/utils/constants';

/** Not part of the HTML design; uses the closing-statement heading style. */
export default function NotFound() {
  usePageTitle('Page not found');

  return (
    <div className="page">
      <section
        style={{ boxSizing: 'border-box', maxWidth: 1280, margin: '0 auto', padding: '120px var(--gutter) 140px', textAlign: 'center' }}
      >
        <h1
          style={{
            margin: '0 0 16px',
            fontWeight: 700,
            fontSize: 'clamp(26px, 4vw, 58px)',
            lineHeight: 1.45,
            letterSpacing: '-0.01em',
            color: '#1F2328',
          }}
        >
          Page not found
        </h1>
        <p style={{ margin: '0 auto 32px', maxWidth: 600, fontSize: 17, lineHeight: 1.6, color: '#3A3F45' }}>
          The page you are looking for does not exist or has moved.
        </p>
        <Button to={ROUTES.home}>Back to home</Button>
      </section>
    </div>
  );
}

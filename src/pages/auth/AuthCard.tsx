import type { ReactNode } from 'react';

interface AuthCardProps {
  title: string;
  children: ReactNode;
  footer: ReactNode;
}

/**
 * Not part of the HTML design: the sign-in pages reuse the Contact page's
 * enquiry column (Poppins 30px heading, 480px column, same fields and button).
 */
export default function AuthCard({ title, children, footer }: AuthCardProps) {
  return (
    <div className="page page--poppins">
      <section style={{ boxSizing: 'border-box', maxWidth: 1080, margin: '0 auto', padding: '96px var(--gutter) 120px' }}>
        <div style={{ maxWidth: 480, margin: '0 auto' }}>
          <h1 style={{ margin: '0 0 16px', fontWeight: 500, fontSize: 30, color: '#1F2328' }}>{title}</h1>
          {children}
          <p style={{ margin: '28px 0 0', fontSize: 16, color: '#3A3F45' }}>{footer}</p>
        </div>
      </section>
    </div>
  );
}

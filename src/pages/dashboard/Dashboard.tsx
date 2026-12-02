import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '@/components/common/Button';
import Loader from '@/components/common/Loader';
import Modal from '@/components/common/Modal';
import Sidebar from '@/components/layout/Sidebar';
import { useAuth } from '@/hooks/useAuth';
import { usePageTitle } from '@/hooks/usePageTitle';
import { userService } from '@/services/userService';
import type { User } from '@/types';
import { ROUTES } from '@/utils/constants';
import { getErrorMessage } from '@/utils/helpers';

const CARD = {
  boxSizing: 'border-box',
  padding: '24px 24px 28px',
  border: '1px solid #A7B77F',
  background: '#FFFFFF',
} as const;

/** Signed-in area. Not part of the HTML design; uses its colours and type. */
export default function Dashboard() {
  usePageTitle('Dashboard');
  const { logout } = useAuth();
  const navigate = useNavigate();

  const [profile, setProfile] = useState<User | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    let active = true;
    userService
      .getProfile()
      .then((u) => active && setProfile(u))
      .catch((err) => active && setError(getErrorMessage(err)));
    return () => {
      active = false;
    };
  }, []);

  const onLogout = async () => {
    setLoggingOut(true);
    await logout();
    navigate(ROUTES.home, { replace: true });
  };

  return (
    <div className="dash">
      <Sidebar onLogout={() => setConfirmOpen(true)} />
      <main className="dash__main">
        <h1 style={{ margin: '0 0 24px', fontWeight: 700, fontSize: 'clamp(28px, 3vw, 40px)', color: '#14161F' }}>
          Dashboard
        </h1>
        {error ? (
          <p role="alert" className="field-error" style={{ fontSize: 16 }}>
            {error}
          </p>
        ) : !profile ? (
          <Loader label="Loading your profile" />
        ) : (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
            <section style={{ ...CARD, flex: '1 1 320px', maxWidth: 520 }}>
              <h2 style={{ margin: '0 0 16px', fontSize: 20, fontWeight: 600, color: '#6F8A35' }}>Your profile</h2>
              <dl className="profile-grid">
                <dt style={{ color: '#6A6F75' }}>Name</dt>
                <dd style={{ margin: 0 }}>{profile.name}</dd>
                <dt style={{ color: '#6A6F75' }}>E-Mail</dt>
                <dd style={{ margin: 0, overflowWrap: 'anywhere' }}>{profile.email}</dd>
                {profile.phone ? (
                  <>
                    <dt style={{ color: '#6A6F75' }}>Phone</dt>
                    <dd style={{ margin: 0 }}>{profile.phone}</dd>
                  </>
                ) : null}
                <dt style={{ color: '#6A6F75' }}>Member since</dt>
                <dd style={{ margin: 0 }}>{new Date(profile.createdAt).toLocaleDateString()}</dd>
              </dl>
            </section>
            <section
              style={{ ...CARD, flex: '1 1 320px', maxWidth: 520, background: '#7B9540', border: 0, color: '#FFFFFF' }}
            >
              <h2 style={{ margin: '0 0 12px', fontSize: 20, fontWeight: 600 }}>Talk to our team</h2>
              <p style={{ margin: '0 0 20px', fontSize: 16, lineHeight: 1.6 }}>
                Contact us today to explore our services and take advantage of the great deals available from us
              </p>
              <Button to={ROUTES.contact} style={{ background: '#FFFFFF', color: '#5E7430' }}>
                Contact Us
              </Button>
            </section>
          </div>
        )}
      </main>

      <Modal open={confirmOpen} onClose={() => setConfirmOpen(false)} title="Log out?">
        <p style={{ margin: '0 0 24px', fontSize: 16, lineHeight: 1.6, color: '#3A3F45' }}>
          You will need to log in again to view your dashboard.
        </p>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn--md"
            style={{ background: 'transparent', color: '#1F2328', border: '1px solid #CFD3CD' }}
            onClick={() => setConfirmOpen(false)}
          >
            Cancel
          </button>
          <Button onClick={onLogout} loading={loggingOut}>
            Log out
          </Button>
        </div>
      </Modal>
    </div>
  );
}

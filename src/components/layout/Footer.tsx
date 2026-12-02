import { Link } from 'react-router-dom';
import { footerWave, logo } from '@/assets/img';
import { FacebookIcon, InstagramIcon, MailIcon, PhoneIcon, TwitterIcon } from '@/assets/icons';
import { CONTACT, COPYRIGHT, FOOTER_COMPANY_LINKS, FOOTER_QUICK_LINKS, ROUTES, SOCIAL_LINKS } from '@/utils/constants';

export default function Footer() {
  return (
    <footer className="site-footer">
      <img src={footerWave} alt="" aria-hidden className="site-footer__wave" />
      <div className="site-footer__body">
        <div className="site-footer__inner">
          <div className="site-footer__brand">
            <Link to={ROUTES.home} aria-label="Next Gen Agrivoltaics home" className="site-footer__brand-link">
              <img src={logo} alt="Next Gen Agrivoltaics" className="site-footer__logo" width={220} height={160} />
            </Link>
            <p className="site-footer__tagline">
              Contact us today to explore our services and take advantage of the great deals available from us
            </p>
          </div>

          <div className="site-footer__columns">
            <nav aria-label="Company" className="site-footer__column" style={{ minWidth: 'min(140px, 100%)' }}>
              <h2 className="site-footer__heading">Company</h2>
              {FOOTER_COMPANY_LINKS.map((l) => (
                <Link key={l.key} to={l.path} className="site-footer__link">
                  {l.label}
                </Link>
              ))}
            </nav>

            <nav aria-label="Quick links" className="site-footer__column" style={{ minWidth: 'min(160px, 100%)' }}>
              <h2 className="site-footer__heading">Quick Links</h2>
              {FOOTER_QUICK_LINKS.map((l) => (
                <Link key={l.key} to={l.path} className="site-footer__link">
                  {l.label}
                </Link>
              ))}
            </nav>

            <div className="site-footer__column" style={{ minWidth: 'min(240px, 100%)' }}>
              <h2 className="site-footer__heading">Contact</h2>
              <a href={CONTACT.phoneHref} className="site-footer__link site-footer__link--icon">
                <PhoneIcon color="#FFFFFF" />
                {CONTACT.phoneDisplayFooter}
              </a>
              <a href={CONTACT.emailHref} className="site-footer__link site-footer__link--icon">
                <MailIcon color="#FFFFFF" />
                <span>{CONTACT.emailDisplay}</span>
              </a>
              <div className="site-footer__social">
                <a href={SOCIAL_LINKS.facebook} aria-label="Facebook" className="site-footer__social-link">
                  <FacebookIcon />
                </a>
                <a href={SOCIAL_LINKS.twitter} aria-label="Twitter" className="site-footer__social-link">
                  <TwitterIcon />
                </a>
                <a href={SOCIAL_LINKS.instagram} aria-label="Instagram" className="site-footer__social-link">
                  <InstagramIcon />
                </a>
              </div>
            </div>
          </div>
        </div>
        <p className="site-footer__copyright">{COPYRIGHT}</p>
      </div>
    </footer>
  );
}

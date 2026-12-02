import { useState, type ChangeEvent, type FormEvent } from 'react';
import { heroContact } from '@/assets/img';
import { MailIcon, PhoneIcon, PinIcon } from '@/assets/icons';
import Button from '@/components/common/Button';
import Input from '@/components/common/Input';
import PageHero from '@/components/sections/PageHero';
import { contactService } from '@/services/contactService';
import { usePageTitle } from '@/hooks/usePageTitle';
import type { Enquiry, FieldErrors } from '@/types';
import { CONTACT } from '@/utils/constants';
import { getErrorMessage, trimValues } from '@/utils/helpers';
import { hasErrors, validateEnquiry } from '@/utils/validators';

const EMPTY: Enquiry = { firstName: '', phone: '', email: '', city: '', zip: '', message: '' };

const CONTACT_ROW = {
  display: 'flex',
  gap: 28,
  alignItems: 'center',
  minWidth: 0,
  color: '#1F2328',
  textDecoration: 'none',
} as const;

export default function Contact() {
  usePageTitle('Contact');

  const [values, setValues] = useState<Enquiry>(EMPTY);
  const [errors, setErrors] = useState<FieldErrors<Enquiry>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name as keyof Enquiry]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const clean = trimValues(values);
    const found = validateEnquiry(clean);
    setErrors(found);
    if (hasErrors(found)) return;

    setSubmitting(true);
    setSubmitError(null);
    try {
      await contactService.submitEnquiry(clean);
      setSent(true);
      setValues(EMPTY);
    } catch (err) {
      setSubmitError(getErrorMessage(err, 'We could not send your enquiry. Please try again.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page page--poppins">
      <PageHero
        image={heroContact}
        alt="Long row of solar panels under a clear blue sky"
        title="Contact"
        background="#2a6fb3"
        align="center"
        padding="0 var(--gutter) 2%"
        titleStyle={{
          fontFamily: 'var(--font-inter)',
          fontWeight: 800,
          fontSize: 'clamp(var(--title-min), 5.4vw, 76px)',
          textShadow: '0 2px 18px rgba(0,0,0,0.3)',
        }}
      />

      <section
        style={{
          boxSizing: 'border-box',
          maxWidth: 1080,
          margin: '0 auto',
          padding: '96px var(--gutter) 120px',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          gap: '56px 48px',
        }}
      >
        {/* Details */}
        <div style={{ flex: '1 1 380px', maxWidth: 480, minWidth: 0 }}>
          <h2 style={{ margin: '0 0 24px', fontWeight: 500, fontSize: 30, color: '#1F2328' }}>Contact us</h2>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
              fontSize: 'clamp(18px, 1.8vw, 22px)',
              fontWeight: 500,
              lineHeight: 1.45,
              color: '#1F2328',
            }}
          >
            <div style={{ display: 'flex', gap: 28, alignItems: 'flex-start', minWidth: 0 }}>
              <PinIcon color="#5F6368" style={{ flex: 'none', marginTop: 8 }} />
              <span style={{ minWidth: 0 }}>{CONTACT.address}</span>
            </div>
            <a href={CONTACT.phoneHref} style={CONTACT_ROW}>
              <PhoneIcon size={20} color="#5F6368" style={{ flex: 'none' }} />
              {CONTACT.phoneDisplayContact}
            </a>
            <a href={CONTACT.emailHref} style={CONTACT_ROW}>
              <MailIcon size={20} color="#5F6368" style={{ flex: 'none' }} />
              <span style={{ minWidth: 0, overflowWrap: 'anywhere' }}>{CONTACT.emailDisplay}</span>
            </a>
          </div>
        </div>

        {/* Enquiry form */}
        <div style={{ flex: '1 1 380px', maxWidth: 480, minWidth: 0 }}>
          <h2 style={{ margin: '0 0 16px', fontWeight: 500, fontSize: 30, color: '#1F2328' }}>For Enquiry</h2>
          {sent ? (
            <div
              role="status"
              style={{
                padding: 24,
                border: '1px solid #7B9540',
                background: '#E9EDC8',
                fontSize: 17,
                lineHeight: 1.5,
                color: '#2C3036',
              }}
            >
              Thank you — your enquiry has been sent. Our team will get back to you shortly.
            </div>
          ) : (
            <form onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <Input
                id="cf-name"
                name="firstName"
                label="First Name"
                placeholder="First Name"
                autoComplete="given-name"
                value={values.firstName}
                onChange={onChange}
                error={errors.firstName}
              />
              <Input
                id="cf-phone"
                name="phone"
                type="tel"
                label="Phone Number"
                placeholder="Phone Number"
                autoComplete="tel"
                inputMode="tel"
                value={values.phone}
                onChange={onChange}
                error={errors.phone}
              />
              <Input
                id="cf-email"
                name="email"
                type="email"
                label="E-Mail"
                placeholder="E-Mail"
                autoComplete="email"
                value={values.email}
                onChange={onChange}
                error={errors.email}
              />
              <Input
                id="cf-city"
                name="city"
                label="City"
                placeholder="City"
                autoComplete="address-level2"
                value={values.city}
                onChange={onChange}
                error={errors.city}
              />
              <Input
                id="cf-zip"
                name="zip"
                label="Postal/Zip Code"
                placeholder="Postal/Zip Code"
                autoComplete="postal-code"
                value={values.zip}
                onChange={onChange}
                error={errors.zip}
              />
              <Input
                multiline
                id="cf-msg"
                name="message"
                label="Your Message (Required)"
                placeholder="Your Message(Required)"
                required
                value={values.message}
                onChange={onChange}
                error={errors.message}
              />
              {submitError ? (
                <p role="alert" className="field-error" style={{ margin: 0 }}>
                  {submitError}
                </p>
              ) : null}
              <div className="form-actions">
                <Button type="submit" size="submit" loading={submitting}>
                  Submit
                </Button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}

import type { Enquiry, FieldErrors, LoginPayload, RegisterPayload } from '@/types';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Digits with optional leading +, spaces, dashes and brackets; 7–15 digits.
const PHONE_RE = /^\+?[\d\s\-()]{7,20}$/;
const ZIP_RE = /^[A-Za-z0-9\s-]{3,10}$/;

export const isRequired = (value: string): boolean => value.trim().length > 0;

export const isEmail = (value: string): boolean => EMAIL_RE.test(value.trim());

export const isPhone = (value: string): boolean => {
  const v = value.trim();
  if (!PHONE_RE.test(v)) return false;
  const digits = v.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
};

export const isZip = (value: string): boolean => ZIP_RE.test(value.trim());

export const minLength = (value: string, length: number): boolean => value.trim().length >= length;

export function hasErrors<T>(errors: FieldErrors<T>): boolean {
  return Object.values(errors).some(Boolean);
}

/**
 * Contact enquiry: only the message is required (as in the design);
 * optional fields are checked when filled in.
 */
export function validateEnquiry(values: Enquiry): FieldErrors<Enquiry> {
  const errors: FieldErrors<Enquiry> = {};
  if (!isRequired(values.message)) errors.message = 'Please enter your message.';
  if (values.email && !isEmail(values.email)) errors.email = 'Please enter a valid e-mail address.';
  if (values.phone && !isPhone(values.phone)) errors.phone = 'Please enter a valid phone number.';
  if (values.zip && !isZip(values.zip)) errors.zip = 'Please enter a valid postal/zip code.';
  return errors;
}

export function validateLogin(values: LoginPayload): FieldErrors<LoginPayload> {
  const errors: FieldErrors<LoginPayload> = {};
  if (!isRequired(values.email)) errors.email = 'Please enter your e-mail.';
  else if (!isEmail(values.email)) errors.email = 'Please enter a valid e-mail address.';
  if (!isRequired(values.password)) errors.password = 'Please enter your password.';
  return errors;
}

export type RegisterForm = RegisterPayload & { confirmPassword: string };

export function validateRegister(values: RegisterForm): FieldErrors<RegisterForm> {
  const errors: FieldErrors<RegisterForm> = {};
  if (!isRequired(values.name)) errors.name = 'Please enter your name.';
  if (!isRequired(values.email)) errors.email = 'Please enter your e-mail.';
  else if (!isEmail(values.email)) errors.email = 'Please enter a valid e-mail address.';
  if (values.phone && !isPhone(values.phone)) errors.phone = 'Please enter a valid phone number.';
  if (!minLength(values.password, 8)) errors.password = 'Use at least 8 characters.';
  if (values.confirmPassword !== values.password) errors.confirmPassword = 'Passwords do not match.';
  return errors;
}

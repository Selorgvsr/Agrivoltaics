/* Shared application types. */

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  createdAt: string;
}

export interface Session {
  token: string;
  user: User;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  phone?: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

/** Fields of the "For Enquiry" form on the Contact page. */
export interface Enquiry {
  firstName: string;
  phone: string;
  email: string;
  city: string;
  zip: string;
  message: string;
}

export interface EnquiryReceipt {
  id: string;
  receivedAt: string;
}

export type FieldErrors<T> = Partial<Record<keyof T, string>>;

export interface NavItem {
  key: string;
  label: string;
  path: string;
}

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

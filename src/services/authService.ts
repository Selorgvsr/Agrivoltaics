import type { AuthResponse, LoginPayload, RegisterPayload, User } from '@/types';
import { api, ApiError } from '@/services/api';
import { STORAGE_KEYS, USE_MOCK_API } from '@/utils/constants';
import { createId, delay, safeStorage, sha256 } from '@/utils/helpers';

/**
 * Auth endpoints. When VITE_USE_MOCK_API=true the calls are served by a
 * browser-only mock so the UI can be exercised without a backend.
 */
export const authService = {
  login(payload: LoginPayload): Promise<AuthResponse> {
    return USE_MOCK_API ? mock.login(payload) : api.post<AuthResponse>('/auth/login', payload, { auth: false });
  },

  register(payload: RegisterPayload): Promise<AuthResponse> {
    return USE_MOCK_API ? mock.register(payload) : api.post<AuthResponse>('/auth/register', payload, { auth: false });
  },

  async logout(): Promise<void> {
    if (USE_MOCK_API) return;
    try {
      await api.post<void>('/auth/logout');
    } catch {
      /* the local session is cleared regardless */
    }
  },
};

/* ---------- Local mock (development only) ---------- */

interface MockUserRecord extends User {
  passwordHash: string;
}

const mock = {
  users(): MockUserRecord[] {
    return safeStorage.get<MockUserRecord[]>(STORAGE_KEYS.mockUsers, []);
  },

  toUser({ passwordHash: _omit, ...user }: MockUserRecord): User {
    return user;
  },

  async login({ email, password }: LoginPayload): Promise<AuthResponse> {
    await delay(500);
    const record = mock.users().find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
    if (!record || record.passwordHash !== (await sha256(password))) {
      throw new ApiError('Incorrect e-mail or password.', 401);
    }
    return { token: `mock.${createId()}`, user: mock.toUser(record) };
  },

  async register({ name, email, phone, password }: RegisterPayload): Promise<AuthResponse> {
    await delay(600);
    const users = mock.users();
    if (users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase())) {
      throw new ApiError('An account with this e-mail already exists.', 409);
    }
    const record: MockUserRecord = {
      id: createId(),
      name: name.trim(),
      email: email.trim(),
      phone: phone?.trim() || undefined,
      createdAt: new Date().toISOString(),
      passwordHash: await sha256(password),
    };
    safeStorage.set(STORAGE_KEYS.mockUsers, [...users, record]);
    return { token: `mock.${createId()}`, user: mock.toUser(record) };
  },
};

import type { User } from '@/types';
import { api, ApiError } from '@/services/api';
import { sessionStore } from '@/store';
import { USE_MOCK_API } from '@/utils/constants';
import { delay } from '@/utils/helpers';

export const userService = {
  /** Profile of the signed-in user. */
  async getProfile(): Promise<User> {
    if (USE_MOCK_API) {
      await delay(300);
      const session = sessionStore.getState();
      if (!session) throw new ApiError('You are not signed in.', 401);
      return session.user;
    }
    return api.get<User>('/users/me');
  },

  async updateProfile(changes: Partial<Pick<User, 'name' | 'phone'>>): Promise<User> {
    if (USE_MOCK_API) {
      await delay(300);
      const session = sessionStore.getState();
      if (!session) throw new ApiError('You are not signed in.', 401);
      const user = { ...session.user, ...changes };
      sessionStore.setState({ ...session, user });
      return user;
    }
    return api.patch<User>('/users/me', changes);
  },
};

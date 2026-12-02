import type { Enquiry, EnquiryReceipt } from '@/types';
import { api } from '@/services/api';
import { STORAGE_KEYS, USE_MOCK_API } from '@/utils/constants';
import { createId, delay, safeStorage } from '@/utils/helpers';

export const contactService = {
  /** Sends the Contact page "For Enquiry" form. */
  async submitEnquiry(enquiry: Enquiry): Promise<EnquiryReceipt> {
    if (USE_MOCK_API) {
      await delay(600);
      const receipt: EnquiryReceipt = { id: createId(), receivedAt: new Date().toISOString() };
      const saved = safeStorage.get<Array<Enquiry & EnquiryReceipt>>(STORAGE_KEYS.mockEnquiries, []);
      safeStorage.set(STORAGE_KEYS.mockEnquiries, [...saved, { ...enquiry, ...receipt }]);
      return receipt;
    }
    return api.post<EnquiryReceipt>('/enquiries', enquiry, { auth: false });
  },
};

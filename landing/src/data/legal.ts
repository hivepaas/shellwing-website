// Who sells Shellwing Plus, for the Terms and the Refund Policy: Paddle's
// website review needs the seller named, with a contact. The seller and the
// Paddle account are HivePaaS's, so these match hivepaas.com's legal pages.
import { SUPPORT_EMAIL } from './site';

export const legal = {
  /** Who sells the licenses: the owner, an individual (sole trader) with no company. */
  entityName: 'Đào Công Tiến',
  /** Where they are: city and country only, no street address. */
  address: 'Hanoi, Vietnam',
  /** The law the Terms are governed by, read after "governed by". */
  governingLaw:
    'the laws of Vietnam, with the courts of Hanoi deciding any dispute',
  contactEmail: SUPPORT_EMAIL,
  /** When the pages last changed in substance: update it on publishing. */
  updated: 'December 11, 2026',
};

/** Days a payment can be refunded in full, through Paddle. */
export const REFUND_DAYS = 14;
/** Days a paid key keeps working past the period it was paid for. */
export const GRACE_DAYS = 30;
/** Days Plus is free to try, once per account. */
export const TRIAL_DAYS = 14;

/** Two-letter country code, a period, an optional "ENT." (parent BSUID) and up to 128 alphanumeric characters */
const BSUID_PATTERN = /^[A-Z]{2}\.(?:ENT\.)?[A-Za-z0-9]{1,128}$/

/**
 * Checks whether a value is a business-scoped user ID (BSUID), the identifier Meta uses for users who
 * adopted a username and whose phone number may not be available.
 * Reference: https://developers.facebook.com/documentation/business-messaging/whatsapp/business-scoped-user-ids
 * @param value Value to check
 * @returns true for BSUIDs ("US.13491208655302741918") and parent BSUIDs ("US.ENT.11815799212886844830")
 */
export function isBusinessScopedUserId(value: string): boolean {
  return BSUID_PATTERN.test(value)
}

/**
 * Builds the user reference expected by the block list and group participant endpoints
 * @param id Phone number / WhatsApp ID, or BSUID
 */
export function toUserReference(id: string): { user: string } | { user_id: string } {
  return isBusinessScopedUserId(id) ? { user_id: id } : { user: id }
}

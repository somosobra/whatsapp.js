import { WhatsAppApiException } from "../errors/Messages"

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
 * Normalizes a phone number to the format the package sends: a plus sign, the country code and the number, without
 * any other formatting. Meta recommends the plus sign, because without it the Cloud API may prepend the country code
 * of the business phone number.
 * Reference: https://developers.facebook.com/documentation/business-messaging/whatsapp/messages/send-messages
 *
 * It also removes the 9 that Argentine mobile numbers have after the country code. Meta doesn't document which form
 * it expects. Both are reported to reach the same user, but test phone numbers reject the one with the 9 (error 131030).
 * @param phoneNumber Phone number with its country code, or WhatsApp ID, with or without formatting
 * @returns The normalized number ("+15551234567")
 */
export function normalizePhoneNumber(phoneNumber: string): string {
  // Remove the formatting first, so the same number gives the same result however it's written
  const digits = phoneNumber.replace(/\D/g, "").replace(/^549/, "54")

  if (!digits) {
    throw new WhatsAppApiException(`Invalid phone number: "${phoneNumber}"`, 0)
  }

  return `+${digits}`
}

/**
 * Builds the user reference expected by the block list and group participant endpoints
 * @param id Phone number / WhatsApp ID, or BSUID
 */
export function toUserReference(id: string): { user: string } | { user_id: string } {
  return isBusinessScopedUserId(id) ? { user_id: id } : { user: normalizePhoneNumber(id) }
}

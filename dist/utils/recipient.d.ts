/**
 * Checks whether a value is a business-scoped user ID (BSUID), the identifier Meta uses for users who
 * adopted a username and whose phone number may not be available.
 * Reference: https://developers.facebook.com/documentation/business-messaging/whatsapp/business-scoped-user-ids
 * @param value Value to check
 * @returns true for BSUIDs ("US.13491208655302741918") and parent BSUIDs ("US.ENT.11815799212886844830")
 */
export declare function isBusinessScopedUserId(value: string): boolean;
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
export declare function normalizePhoneNumber(phoneNumber: string): string;
/**
 * Builds the user reference expected by the block list and group participant endpoints
 * @param id Phone number / WhatsApp ID, or BSUID
 */
export declare function toUserReference(id: string): {
    user: string;
} | {
    user_id: string;
};

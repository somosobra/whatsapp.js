import { type MessageApiResponse, type MessagePayload } from "../../types/index";
import { type Client } from "../..";
export declare class Message {
    private client;
    constructor(client: Client);
    /**
     * Sends a message through the WhatsApp API with flexible content options
     * @param message Message payload with various content options
     * @returns API response
     */
    send(message: MessagePayload): Promise<MessageApiResponse>;
    /**
     * Normalizes the recipient of a message. Phone numbers go in `to` and business-scoped user IDs (BSUIDs)
     * in `recipient`; a BSUID passed as `to` is moved to `recipient`. Group IDs are sent untouched, since
     * they contain letters.
     * @param payload Message payload
     * @returns A copy of the payload with its recipient normalized
     */
    private resolveRecipient;
    /**
     * Cleans up the phone number to make it compatible with WhatsApp API.
     * Removes formatting characters and the 9 that Argentine mobile numbers have after the country code.
     * Meta doesn't document which form the Cloud API expects. Both are reported to reach the same user, but test
     * phone numbers reject the one with the 9 (error 131030).
     * @param phoneNumber The phone number in international format, with or without formatting.
     * @returns Cleaned phone number for WhatsApp API.
     */
    private cleanPhoneNumber;
    /**
     * Validates the message payload
     * @param payload Message payload
     */
    private validatePayload;
    /**
     * Validates template components and parameters
     * @param components Template components to validate
     */
    private validateTemplateComponents;
    /**
     * Validates an interactive message
     * @param interactive Interactive message data
     */
    private validateInteractive;
    /**
     * Validates the Component payload
     * @param component Component
     */
    private validateComponent;
    /**
     * Checks if a string is a valid URL
     * @param url URL to validate
     * @returns true if the URL is valid
     */
    private isValidUrl;
    /**
     * Checks if a string is a valid email
     * @param email Email to validate
     * @returns true if the email is valid
     */
    private isValidEmail;
    /**
     * Builds the message body based on the provided payload
     * @param payload Message payload
     * @returns Message body for the API
     */
    private buildMessageBody;
}

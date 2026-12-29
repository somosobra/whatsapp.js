import type { Client } from "../client/Client";
import type { MessageApiResponse, MessagePayload } from "../types";
/**
 * Represents a message received from WhatsApp
 */
export declare class IncomingMessage {
    id: string;
    /**
     * Sender's phone number. Undefined when the user adopted a username and their phone number isn't
     * available: identify them by `from_user_id` instead.
     */
    from?: string;
    /** Sender's business-scoped user ID (BSUID) */
    from_user_id?: string;
    /** Sender's parent BSUID, only when parent BSUIDs are enabled for your business portfolio */
    from_parent_user_id?: string;
    /** Group the message was sent to, only for group messages */
    group_id?: string;
    /** Sender's profile name and, if they adopted one, username */
    profile?: {
        name?: string;
        username?: string;
    };
    timestamp: string;
    type: string;
    text?: string;
    image?: any;
    audio?: any;
    video?: any;
    document?: any;
    location?: any;
    contacts?: any[];
    interactive?: any;
    button?: any;
    reaction?: any;
    sticker?: any;
    order?: any;
    context?: any;
    /** System message content, e.g. when a user's phone number or BSUID changes */
    system?: {
        type: string;
        body?: string;
        wa_id?: string;
        user_id?: string;
        parent_user_id?: string;
        previous_user_id?: string;
        previous_parent_user_id?: string;
    };
    /** Details about a message type the Cloud API doesn't support */
    unsupported?: Record<string, unknown>;
    errors?: Array<{
        code: number;
        title?: string;
        message?: string;
        error_data?: {
            details?: string;
        };
    }>;
    private client;
    constructor(data: any, client: Client);
    /**
     * Where a response to this message goes: the group it was sent to, the sender's phone number or,
     * when the phone number isn't available, the sender's BSUID.
     */
    private replyTarget;
    /**
     * Replies to the message, quoting it. Any recipient in the payload is ignored: the reply goes to the
     * sender, or to the group when the message was sent to one.
     * @param payload Content to send
     * @returns API response
     */
    reply(payload: MessagePayload): Promise<MessageApiResponse>;
    /**
     * Reacts to the message with an emoji
     * @param emoji Emoji to react with
     * @returns API response
     */
    react(emoji: string): Promise<MessageApiResponse>;
    /**
     * Marks the message as read
     * @returns API response
     */
    markAsRead(): Promise<any>;
    /**
     * Shows a typing indicator to the sender
     * @returns API response
     */
    sendTypingIndicator(): Promise<any>;
    /**
     * Forwards the message to another recipient
     * @param to Recipient's phone number
     * @returns API response
     */
    forward(to: string): Promise<MessageApiResponse | null>;
}

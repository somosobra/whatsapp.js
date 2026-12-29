import type { LanguageCode } from "./language";
import type { LocationBuilder } from "../models/Location";
import { ContactBuilder } from "../models/Contact";
import { ContactPayloadData, Embed } from ".";
import { ButtonBuilder } from "../models/Button";
import type { ListBuilder } from "../models/List";
export type MessageType = "text" | "template" | "image" | "document" | "audio" | "video" | "sticker" | "location" | "contacts" | "interactive" | "reaction";
export type Component = Embed | LocationBuilder | ContactBuilder | ButtonBuilder | ListBuilder;
export interface FileAttachment {
    type: "audio" | "image" | "document" | "sticker" | "video";
    url?: string;
    id?: string;
    caption?: string;
    filename?: string;
    /**
     * Audio only: send it as a voice message (waveform + play icon) instead of a regular audio file.
     * Requires an OGG file encoded with the OPUS codec.
     */
    voice?: boolean;
}
export interface LocationData {
    latitude: number;
    longitude: number;
    name?: string;
    address?: string;
}
export interface TemplateData {
    name: string;
    language: LanguageCode;
    components?: TemplateComponent[];
}
export interface TemplateComponent {
    type: "header" | "body" | "button" | "footer";
    sub_type?: "quick_reply" | "url" | "CATALOG" | "flow";
    index?: string | number;
    parameters: TemplateParameter[];
}
export interface TemplateParameter {
    type: "text" | "currency" | "date_time" | "image" | "document" | "video" | "payload" | "action" | "location" | "group_id";
    text?: string;
    /** WhatsApp group ID, used by the "group_id" parameter type to send a group invite link template */
    group_id?: string;
    parameter_name?: string;
    currency?: {
        fallback_value: string;
        code: string;
        amount_1000: number;
    };
    date_time?: {
        fallback_value: string;
        day_of_week?: number;
        year?: number;
        month?: number;
        day_of_month?: number;
        hour?: number;
        minute?: number;
        calendar?: "GREGORIAN";
    };
    image?: {
        link: string;
    };
    document?: {
        link: string;
    };
    video?: {
        link: string;
    };
    location?: {
        latitude: number | string;
        longitude: number | string;
        name?: string;
        address?: string;
    };
    payload?: string;
    action?: {
        thumbnail_product_retailer_id?: string;
        catalog_id?: string;
        product_retailer_id?: string;
        link?: string;
        flow_token?: string;
        flow_action_data?: {
            screen?: string;
            data?: Record<string, any>;
        };
    };
}
/** Card of an interactive carousel. Use either media cards or product cards, not both in the same message. */
export type CarouselCard = MediaCarouselCard | ProductCarouselCard;
/** Card with an image or video header and either one URL button or quick-reply buttons */
export interface MediaCarouselCard {
    /** Position of the card, starting at 0 */
    card_index: number;
    type: "cta_url";
    header: {
        type: "image" | "video";
        image?: {
            link?: string;
            id?: string;
        };
        video?: {
            link?: string;
            id?: string;
        };
    };
    body?: {
        text: string;
    };
    action: {
        name: "cta_url";
        parameters: {
            display_text: string;
            url: string;
        };
    } | {
        buttons: Array<{
            type: "quick_reply";
            quick_reply: {
                id: string;
                title: string;
            };
        }>;
    };
}
/** Card showing a single product. Every card must use the same catalog_id. */
export interface ProductCarouselCard {
    /** Position of the card, starting at 0 */
    card_index: number;
    type: "product";
    action: {
        product_retailer_id: string;
        catalog_id: string;
    };
}
export interface InteractiveData {
    type: "button" | "list" | "product" | "product_list" | "cta_url" | "text" | "location_request_message" | "flow" | "address_message" | "carousel" | "catalog_message" | "voice_call" | "call_permission_request" | "request_contact_info";
    header?: {
        type: "text" | "image" | "video" | "document" | "location";
        text?: string;
        image?: {
            link?: string;
            id?: string;
        };
        video?: {
            link?: string;
            id?: string;
        };
        document?: {
            link?: string;
            id?: string;
        };
    };
    /** Optional for "product" and "call_permission_request"; required for every other type */
    body?: {
        text: string;
    };
    footer?: {
        text: string;
    };
    action?: {
        parameters?: {
            /** Button label ("cta_url", "voice_call") */
            display_text?: string;
            /** Button URL ("cta_url") */
            url?: string;
            /** Minutes the call button stays active, 1 to 43200 ("voice_call") */
            ttl_minutes?: number;
            /** Value returned in the call webhook's `cta_payload` ("voice_call") */
            payload?: string;
            /** Product whose image is used as thumbnail ("catalog_message") */
            thumbnail_product_retailer_id?: string;
            [key: string]: unknown;
        };
        /** Cards of a "carousel" message (2 to 10) */
        cards?: CarouselCard[];
        buttons?: Array<{
            type: "reply" | "url";
            reply?: {
                id: string;
                title: string;
            };
            url?: string;
            text?: string;
        }>;
        button?: string;
        sections?: Array<{
            title: string;
            rows: Array<{
                id: string;
                title: string;
                description?: string;
            }>;
        }>;
        catalog_id?: string;
        product_retailer_id?: string;
        name?: string;
        flow_message_version?: string;
        flow_token?: string;
        flow_id?: string;
        flow_cta?: string;
        flow_action?: "navigate" | "data_exchange";
        flow_action_payload?: {
            screen?: string;
            data?: Record<string, any>;
        };
        sections_product_list?: Array<{
            title: string;
            product_items: Array<{
                product_retailer_id: string;
            }>;
        }>;
    };
}
export interface ReactionData {
    message_id: string;
    emoji: string;
}
export interface MessagePayload {
    /** Recipient's phone number with country code, or a group ID when `recipient_type` is "group". Takes precedence over `recipient`. */
    to?: string;
    /**
     * Recipient's business-scoped user ID (BSUID, e.g. "US.13491208655302741918"). Use it to message users
     * who adopted a username and whose phone number isn't available to you.
     */
    recipient?: string;
    recipient_type?: "individual" | "group";
    content?: string;
    preview_url?: boolean;
    template?: TemplateData;
    components?: Component[];
    files?: FileAttachment[];
    interactive?: InteractiveData;
    reaction?: ReactionData;
    context?: Context;
    embeds?: Embed[];
    locationRequest?: {
        body: string;
    };
    flow?: FlowData;
    addressMessage?: AddressMessageData;
    product?: ProductData;
    productList?: {
        catalog_id: string;
        header?: string;
        body: string;
        footer?: string;
        sections: ProductListSection[];
    };
    biz_opaque_callback_data?: string;
}
export interface FlowData {
    header?: string;
    body: string;
    footer?: string;
    flow_id?: string;
    flow_name?: string;
    flow_cta: string;
    flow_token?: string;
    flow_message_version?: string;
    flow_action?: "navigate" | "data_exchange";
    flow_action_payload?: {
        screen?: string;
        data?: Record<string, any>;
    };
    mode?: "draft" | "published";
}
export interface AddressMessageData {
    /** Text shown above the address form */
    body: string;
    /** ISO country code. Meta currently supports address messages in India ("IN") only. */
    country: string;
    values?: {
        name?: string;
        phone_number?: string;
        in_pin_code?: string;
        house_number?: string;
        floor_number?: string;
        tower_number?: string;
        building_name?: string;
        address?: string;
        landmark_area?: string;
        city?: string;
        state?: string;
    };
    saved_addresses?: Array<{
        id: string;
        value: {
            name?: string;
            phone_number?: string;
            in_pin_code?: string;
            floor_number?: string;
            tower_number?: string;
            building_name?: string;
            address?: string;
            landmark_area?: string;
            city?: string;
            state?: string;
        };
    }>;
}
export interface MessageBodyPayload {
    messaging_product: string;
    recipient_type?: string;
    to?: string;
    recipient?: string;
    type: MessageType;
    context?: Context;
    text?: {
        preview_url?: boolean;
        body: string;
    };
    template?: {
        name: string;
        language: {
            code: LanguageCode;
        };
        components?: TemplateComponent[];
    };
    image?: {
        link?: string;
        id?: string;
        caption?: string;
    };
    document?: {
        link?: string;
        id?: string;
        caption?: string;
        filename?: string;
    };
    audio?: {
        link?: string;
        id?: string;
        voice?: boolean;
    };
    video?: {
        link?: string;
        id?: string;
        caption?: string;
    };
    sticker?: {
        link?: string;
        id?: string;
    };
    location?: LocationData;
    contacts?: ContactPayloadData[];
    interactive?: InteractiveData;
    reaction?: ReactionData;
    biz_opaque_callback_data?: string;
}
export interface MessageApiResponse {
    messaging_product: string;
    contacts: ContactResponse[];
    messages: Message[];
}
export interface ContactResponse {
    /** The recipient as it was sent to Meta: phone number ("+15551234567"), BSUID or group ID */
    input: string;
    /** Only present when the message was sent to a phone number */
    wa_id?: string;
    /** Only present when the message was sent to a BSUID */
    user_id?: string;
    parent_user_id?: string;
}
export interface Message {
    id: string;
    status?: "sent" | "delivered" | "read" | "failed";
    timestamp?: string;
}
export interface Context {
    message_id: string;
}
export interface MediaUploadResponse {
    id: string;
}
export interface MediaUrlResponse {
    messaging_product: string;
    url: string;
    mime_type: string;
    sha256: string;
    file_size: string;
    id: string;
}
export interface MediaDeleteResponse {
    success: boolean;
}
export interface TypingIndicatorPayload {
    messaging_product: string;
    recipient_type: string;
    to: string;
    typing?: "typing";
    status?: "read";
    message_id?: string;
}
export interface AddressMessagePayload {
    messaging_product: string;
    recipient_type: string;
    to: string;
    type: "interactive";
    interactive: {
        type: "address_message";
        body: {
            text: string;
        };
        action: {
            name: "address_message";
            parameters: Omit<AddressMessageData, "body">;
        };
    };
}
export interface ProductData {
    catalog_id: string;
    product_retailer_id: string;
    body?: string;
    footer?: string;
}
export interface ProductListSection {
    title: string;
    product_items: Array<{
        product_retailer_id: string;
    }>;
}

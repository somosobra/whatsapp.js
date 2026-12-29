import type { Client } from "../client/Client"
import type { MessageApiResponse, MessagePayload } from "../types"
import { WhatsAppApiException } from "../errors/Messages"

/** Splits text into the characters a person sees: "👨‍👩‍👧" is one, even though it takes 8 UTF-16 code units */
const graphemeSegmenter = new Intl.Segmenter("en", { granularity: "grapheme" })

/**
 * Represents a message received from WhatsApp
 */
export class IncomingMessage {
  // Message properties
  public id!: string
  /**
   * Sender's phone number. Undefined when the user adopted a username and their phone number isn't
   * available: identify them by `from_user_id` instead.
   */
  public from?: string
  /** Sender's business-scoped user ID (BSUID) */
  public from_user_id?: string
  /** Sender's parent BSUID, only when parent BSUIDs are enabled for your business portfolio */
  public from_parent_user_id?: string
  /** Group the message was sent to, only for group messages */
  public group_id?: string
  /** Sender's profile name and, if they adopted one, username */
  public profile?: { name?: string; username?: string }
  public timestamp!: string
  public type!: string
  public text?: string
  public image?: any
  public audio?: any
  public video?: any
  public document?: any
  public location?: any
  public contacts?: any[]
  public interactive?: any
  public button?: any
  public reaction?: any
  public sticker?: any
  public order?: any
  public context?: any
  /** System message content, e.g. when a user's phone number or BSUID changes */
  public system?: {
    type: string
    body?: string
    wa_id?: string
    user_id?: string
    parent_user_id?: string
    previous_user_id?: string
    previous_parent_user_id?: string
  }
  /** Details about a message type the Cloud API doesn't support */
  public unsupported?: Record<string, unknown>
  public errors?: Array<{ code: number; title?: string; message?: string; error_data?: { details?: string } }>

  // Reference to the client
  private client: Client

  constructor(data: any, client: Client) {
    this.client = client

    // Copy all properties from the data object
    Object.assign(this, data)
  }

  /**
   * Where a response to this message goes: the group it was sent to, the sender's phone number or,
   * when the phone number isn't available, the sender's BSUID.
   */
  private replyTarget(): Pick<MessagePayload, "to" | "recipient" | "recipient_type"> {
    if (this.group_id) return { to: this.group_id, recipient_type: "group" }
    if (this.from) return { to: this.from }
    return { recipient: this.from_user_id }
  }

  /**
   * Replies to the message, quoting it. Any recipient in the payload is ignored: the reply goes to the
   * sender, or to the group when the message was sent to one.
   * @param payload Content to send
   * @returns API response
   */
  async reply(payload: MessagePayload): Promise<MessageApiResponse> {
    return this.client.message.send({
      ...payload,
      to: undefined,
      recipient: undefined,
      ...this.replyTarget(),
      context: { message_id: this.id },
    })
  }

  /**
   * Reacts to the message with an emoji
   * @param emoji Emoji to react with
   * @returns API response
   */
  async react(emoji: string): Promise<MessageApiResponse> {
    if (!this.id) {
      throw new WhatsAppApiException("Cannot react to a message without an ID", 0)
    }

    if ([...graphemeSegmenter.segment(emoji)].length > 1) {
      throw new WhatsAppApiException("Cannot react with more than one emoji", 0);
    }

    return this.client.message.send({
      ...this.replyTarget(),
      reaction: {
        message_id: this.id,
        emoji,
      },
    })
  }

  /**
   * Marks the message as read
   * @returns API response
   */
  async markAsRead(): Promise<any> {
    if (!this.id) {
      throw new WhatsAppApiException("Cannot mark a message as read without an ID", 0)
    }

    return this.client.markAsRead(this.id)
  }

  /**
   * Shows a typing indicator to the sender
   * @returns API response
   */
  async sendTypingIndicator(): Promise<any> {
    if (!this.id) {
      throw new WhatsAppApiException("Cannot send typing indicator without a message ID", 0)
    }

    return this.client.sendTypingIndicator(this.id)
  }

  /**
   * Forwards the message to another recipient
   * @param to Recipient's phone number
   * @returns API response
   */
  async forward(to: string): Promise<MessageApiResponse | null> {
    // Different handling based on message type
    switch (this.type) {
      case "text":
        if (this.text) {
          return this.client.message.send({
            to,
            content: this.text,
          })
        }
        break
      case "image":
        if (this.image && (this.image.id || this.image.link)) {
          return this.client.message.send({
            to,
            files: [
              {
                type: "image",
                ...(this.image.id ? { id: this.image.id } : {}),
                ...(this.image.link ? { url: this.image.link } : {}),
                caption: this.image.caption,
              },
            ],
          })
        }
        break
      case "video":
        if (this.video && (this.video.id || this.video.link)) {
          return this.client.message.send({
            to,
            files: [
              {
                type: "video",
                ...(this.video.id ? { id: this.video.id } : {}),
                ...(this.video.link ? { url: this.video.link } : {}),
                caption: this.video.caption,
              },
            ],
          })
        }
        break
      case "audio":
        if (this.audio && (this.audio.id || this.audio.link)) {
          return this.client.message.send({
            to,
            files: [
              {
                type: "audio",
                ...(this.audio.id ? { id: this.audio.id } : {}),
                ...(this.audio.link ? { url: this.audio.link } : {}),
              },
            ],
          })
        }
        break
      case "document":
        if (this.document && (this.document.id || this.document.link)) {
          return this.client.message.send({
            to,
            files: [
              {
                type: "document",
                ...(this.document.id ? { id: this.document.id } : {}),
                ...(this.document.link ? { url: this.document.link } : {}),
                caption: this.document.caption,
                filename: this.document.filename,
              },
            ],
          })
        }
        break
      case "sticker":
        if (this.sticker && (this.sticker.id || this.sticker.link)) {
          return this.client.message.send({
            to,
            files: [
              {
                type: "sticker",
                ...(this.sticker.id ? { id: this.sticker.id } : {}),
                ...(this.sticker.link ? { url: this.sticker.link } : {}),
              },
            ],
          })
        }
        break
      case "location":
        // if (this.location) {
        //   return this.client.message.send({
        //     to,
        //     location: this.location,
        //   })
        // }
        break
      // Add more cases as needed
    }

    // If we couldn't forward the message
    throw new WhatsAppApiException(`Cannot forward message of type ${this.type}`, 0)
  }
}


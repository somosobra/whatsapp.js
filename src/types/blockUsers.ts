// Block Users API types
// https://developers.facebook.com/docs/whatsapp/cloud-api/guides/block-users

export interface BlockUserEntry {
  /** The user as it was sent to Meta: phone number ("+15551234567") or BSUID (not returned when listing) */
  input?: string
  /** Present when the user was blocked by phone number */
  wa_id?: string
  /** Business-scoped user ID (BSUID), present when the user was blocked by it */
  user_id?: string
}

export interface BlockUserError extends BlockUserEntry {
  errors: Array<{ code: number; message: string }>
}

export interface BlockUsersResponse {
  messaging_product: "whatsapp"
  block_users: {
    added_users?: BlockUserEntry[]
    failed_users?: BlockUserError[]
  }
}

export interface UnblockUsersResponse {
  messaging_product: "whatsapp"
  block_users: {
    removed_users?: BlockUserEntry[]
  }
}

export interface BlockedUsersPaging {
  cursors?: {
    before?: string
    after?: string
  }
  next?: string
  previous?: string
}

export interface ListBlockedUsersParams {
  limit?: number
  after?: string
  before?: string
}

export interface ListBlockedUsersResponse {
  data: BlockUserEntry[]
  paging?: BlockedUsersPaging
}

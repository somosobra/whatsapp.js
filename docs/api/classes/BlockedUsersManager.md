---
layout: default
title: "Class: BlockedUsersManager"
parent: Classes
grand_parent: API Reference
---
[**@somosobra/whatsapp.js v3.0.0**](../README.md)

***

[@somosobra/whatsapp.js](../globals.md) / BlockedUsersManager

# Class: BlockedUsersManager

Defined in: [src/client/actions/BlockedUsers.ts:16](https://github.com/somosobra/whatsapp.js/blob/prod/src/client/actions/BlockedUsers.ts#L16)

Manages the phone number's block list: blocking/unblocking users and listing who's
currently blocked, via the `block_users` endpoint. Blocked users can't send messages
to, or receive messages from, this phone number.

## Constructors

### Constructor

> **new BlockedUsersManager**(`client`): `BlockedUsersManager`

Defined in: [src/client/actions/BlockedUsers.ts:19](https://github.com/somosobra/whatsapp.js/blob/prod/src/client/actions/BlockedUsers.ts#L19)

#### Parameters

##### client

[`Client`](Client.md)

#### Returns

`BlockedUsersManager`

## Methods

### block()

> **block**(`waIds`): `Promise`\<[`BlockUsersResponse`](../interfaces/BlockUsersResponse.md)\>

Defined in: [src/client/actions/BlockedUsers.ts:34](https://github.com/somosobra/whatsapp.js/blob/prod/src/client/actions/BlockedUsers.ts#L34)

Blocks one or more users, by WhatsApp ID / phone number.

#### Parameters

##### waIds

`string`[]

WhatsApp IDs (phone numbers, international format, no leading "+")

#### Returns

`Promise`\<[`BlockUsersResponse`](../interfaces/BlockUsersResponse.md)\>

Which users were blocked and which failed, if any

***

### list()

> **list**(`params?`): `Promise`\<[`ListBlockedUsersResponse`](../interfaces/ListBlockedUsersResponse.md)\>

Defined in: [src/client/actions/BlockedUsers.ts:62](https://github.com/somosobra/whatsapp.js/blob/prod/src/client/actions/BlockedUsers.ts#L62)

Lists users currently blocked by this phone number.

#### Parameters

##### params?

[`ListBlockedUsersParams`](../interfaces/ListBlockedUsersParams.md) = `{}`

Pagination options

#### Returns

`Promise`\<[`ListBlockedUsersResponse`](../interfaces/ListBlockedUsersResponse.md)\>

The list of blocked users

***

### unblock()

> **unblock**(`waIds`): `Promise`\<[`UnblockUsersResponse`](../interfaces/UnblockUsersResponse.md)\>

Defined in: [src/client/actions/BlockedUsers.ts:48](https://github.com/somosobra/whatsapp.js/blob/prod/src/client/actions/BlockedUsers.ts#L48)

Unblocks one or more previously blocked users.

#### Parameters

##### waIds

`string`[]

WhatsApp IDs (phone numbers, international format, no leading "+")

#### Returns

`Promise`\<[`UnblockUsersResponse`](../interfaces/UnblockUsersResponse.md)\>

Which users were unblocked

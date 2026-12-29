---
layout: default
title: "Interface: BlockUserEntry"
parent: Interfaces
grand_parent: API Reference
---
[**@somosobra/whatsapp.js v3.0.1**](../README.md)

***

[@somosobra/whatsapp.js](../globals.md) / BlockUserEntry

# Interface: BlockUserEntry

Defined in: [src/types/blockUsers.ts:4](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/blockUsers.ts#L4)

## Extended by

- [`BlockUserError`](BlockUserError.md)

## Properties

### input?

> `optional` **input?**: `string`

Defined in: [src/types/blockUsers.ts:6](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/blockUsers.ts#L6)

The user exactly as it was sent in the request (not returned when listing)

***

### user\_id?

> `optional` **user\_id?**: `string`

Defined in: [src/types/blockUsers.ts:10](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/blockUsers.ts#L10)

Business-scoped user ID (BSUID), present when the user was blocked by it

***

### wa\_id?

> `optional` **wa\_id?**: `string`

Defined in: [src/types/blockUsers.ts:8](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/blockUsers.ts#L8)

Present when the user was blocked by phone number

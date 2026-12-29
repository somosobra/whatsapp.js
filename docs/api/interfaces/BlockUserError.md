---
layout: default
title: "Interface: BlockUserError"
parent: Interfaces
grand_parent: API Reference
---
[**@somosobra/whatsapp.js v3.0.1**](../README.md)

***

[@somosobra/whatsapp.js](../globals.md) / BlockUserError

# Interface: BlockUserError

Defined in: [src/types/blockUsers.ts:13](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/blockUsers.ts#L13)

## Extends

- [`BlockUserEntry`](BlockUserEntry.md)

## Properties

### errors

> **errors**: `object`[]

Defined in: [src/types/blockUsers.ts:14](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/blockUsers.ts#L14)

#### code

> **code**: `number`

#### message

> **message**: `string`

***

### input?

> `optional` **input?**: `string`

Defined in: [src/types/blockUsers.ts:6](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/blockUsers.ts#L6)

The user exactly as it was sent in the request (not returned when listing)

#### Inherited from

[`BlockUserEntry`](BlockUserEntry.md).[`input`](BlockUserEntry.md#input)

***

### user\_id?

> `optional` **user\_id?**: `string`

Defined in: [src/types/blockUsers.ts:10](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/blockUsers.ts#L10)

Business-scoped user ID (BSUID), present when the user was blocked by it

#### Inherited from

[`BlockUserEntry`](BlockUserEntry.md).[`user_id`](BlockUserEntry.md#user_id)

***

### wa\_id?

> `optional` **wa\_id?**: `string`

Defined in: [src/types/blockUsers.ts:8](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/blockUsers.ts#L8)

Present when the user was blocked by phone number

#### Inherited from

[`BlockUserEntry`](BlockUserEntry.md).[`wa_id`](BlockUserEntry.md#wa_id)

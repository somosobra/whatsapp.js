---
layout: default
title: "Class: IncomingMessage"
parent: Classes
grand_parent: API Reference
---
[**@somosobra/whatsapp.js v3.0.0**](../README.md)

***

[@somosobra/whatsapp.js](../globals.md) / IncomingMessage

# Class: IncomingMessage

Defined in: [src/models/IncomingMessage.ts:8](https://github.com/somosobra/whatsapp.js/blob/prod/src/models/IncomingMessage.ts#L8)

Represents a message received from WhatsApp

## Constructors

### Constructor

> **new IncomingMessage**(`data`, `client`): `IncomingMessage`

Defined in: [src/models/IncomingMessage.ts:56](https://github.com/somosobra/whatsapp.js/blob/prod/src/models/IncomingMessage.ts#L56)

#### Parameters

##### data

`any`

##### client

[`Client`](Client.md)

#### Returns

`IncomingMessage`

## Properties

### audio?

> `optional` **audio?**: `any`

Defined in: [src/models/IncomingMessage.ts:28](https://github.com/somosobra/whatsapp.js/blob/prod/src/models/IncomingMessage.ts#L28)

***

### button?

> `optional` **button?**: `any`

Defined in: [src/models/IncomingMessage.ts:34](https://github.com/somosobra/whatsapp.js/blob/prod/src/models/IncomingMessage.ts#L34)

***

### contacts?

> `optional` **contacts?**: `any`[]

Defined in: [src/models/IncomingMessage.ts:32](https://github.com/somosobra/whatsapp.js/blob/prod/src/models/IncomingMessage.ts#L32)

***

### context?

> `optional` **context?**: `any`

Defined in: [src/models/IncomingMessage.ts:38](https://github.com/somosobra/whatsapp.js/blob/prod/src/models/IncomingMessage.ts#L38)

***

### document?

> `optional` **document?**: `any`

Defined in: [src/models/IncomingMessage.ts:30](https://github.com/somosobra/whatsapp.js/blob/prod/src/models/IncomingMessage.ts#L30)

***

### errors?

> `optional` **errors?**: `object`[]

Defined in: [src/models/IncomingMessage.ts:51](https://github.com/somosobra/whatsapp.js/blob/prod/src/models/IncomingMessage.ts#L51)

#### code

> **code**: `number`

#### error\_data?

> `optional` **error\_data?**: `object`

##### error\_data.details?

> `optional` **details?**: `string`

#### message?

> `optional` **message?**: `string`

#### title?

> `optional` **title?**: `string`

***

### from?

> `optional` **from?**: `string`

Defined in: [src/models/IncomingMessage.ts:15](https://github.com/somosobra/whatsapp.js/blob/prod/src/models/IncomingMessage.ts#L15)

Sender's phone number. Undefined when the user adopted a username and their phone number isn't
available: identify them by `from_user_id` instead.

***

### from\_parent\_user\_id?

> `optional` **from\_parent\_user\_id?**: `string`

Defined in: [src/models/IncomingMessage.ts:19](https://github.com/somosobra/whatsapp.js/blob/prod/src/models/IncomingMessage.ts#L19)

Sender's parent BSUID, only when parent BSUIDs are enabled for your business portfolio

***

### from\_user\_id?

> `optional` **from\_user\_id?**: `string`

Defined in: [src/models/IncomingMessage.ts:17](https://github.com/somosobra/whatsapp.js/blob/prod/src/models/IncomingMessage.ts#L17)

Sender's business-scoped user ID (BSUID)

***

### group\_id?

> `optional` **group\_id?**: `string`

Defined in: [src/models/IncomingMessage.ts:21](https://github.com/somosobra/whatsapp.js/blob/prod/src/models/IncomingMessage.ts#L21)

Group the message was sent to, only for group messages

***

### id

> **id**: `string`

Defined in: [src/models/IncomingMessage.ts:10](https://github.com/somosobra/whatsapp.js/blob/prod/src/models/IncomingMessage.ts#L10)

***

### image?

> `optional` **image?**: `any`

Defined in: [src/models/IncomingMessage.ts:27](https://github.com/somosobra/whatsapp.js/blob/prod/src/models/IncomingMessage.ts#L27)

***

### interactive?

> `optional` **interactive?**: `any`

Defined in: [src/models/IncomingMessage.ts:33](https://github.com/somosobra/whatsapp.js/blob/prod/src/models/IncomingMessage.ts#L33)

***

### location?

> `optional` **location?**: `any`

Defined in: [src/models/IncomingMessage.ts:31](https://github.com/somosobra/whatsapp.js/blob/prod/src/models/IncomingMessage.ts#L31)

***

### order?

> `optional` **order?**: `any`

Defined in: [src/models/IncomingMessage.ts:37](https://github.com/somosobra/whatsapp.js/blob/prod/src/models/IncomingMessage.ts#L37)

***

### profile?

> `optional` **profile?**: `object`

Defined in: [src/models/IncomingMessage.ts:23](https://github.com/somosobra/whatsapp.js/blob/prod/src/models/IncomingMessage.ts#L23)

Sender's profile name and, if they adopted one, username

#### name?

> `optional` **name?**: `string`

#### username?

> `optional` **username?**: `string`

***

### reaction?

> `optional` **reaction?**: `any`

Defined in: [src/models/IncomingMessage.ts:35](https://github.com/somosobra/whatsapp.js/blob/prod/src/models/IncomingMessage.ts#L35)

***

### sticker?

> `optional` **sticker?**: `any`

Defined in: [src/models/IncomingMessage.ts:36](https://github.com/somosobra/whatsapp.js/blob/prod/src/models/IncomingMessage.ts#L36)

***

### system?

> `optional` **system?**: `object`

Defined in: [src/models/IncomingMessage.ts:40](https://github.com/somosobra/whatsapp.js/blob/prod/src/models/IncomingMessage.ts#L40)

System message content, e.g. when a user's phone number or BSUID changes

#### body?

> `optional` **body?**: `string`

#### parent\_user\_id?

> `optional` **parent\_user\_id?**: `string`

#### previous\_parent\_user\_id?

> `optional` **previous\_parent\_user\_id?**: `string`

#### previous\_user\_id?

> `optional` **previous\_user\_id?**: `string`

#### type

> **type**: `string`

#### user\_id?

> `optional` **user\_id?**: `string`

#### wa\_id?

> `optional` **wa\_id?**: `string`

***

### text?

> `optional` **text?**: `string`

Defined in: [src/models/IncomingMessage.ts:26](https://github.com/somosobra/whatsapp.js/blob/prod/src/models/IncomingMessage.ts#L26)

***

### timestamp

> **timestamp**: `string`

Defined in: [src/models/IncomingMessage.ts:24](https://github.com/somosobra/whatsapp.js/blob/prod/src/models/IncomingMessage.ts#L24)

***

### type

> **type**: `string`

Defined in: [src/models/IncomingMessage.ts:25](https://github.com/somosobra/whatsapp.js/blob/prod/src/models/IncomingMessage.ts#L25)

***

### unsupported?

> `optional` **unsupported?**: `Record`\<`string`, `unknown`\>

Defined in: [src/models/IncomingMessage.ts:50](https://github.com/somosobra/whatsapp.js/blob/prod/src/models/IncomingMessage.ts#L50)

Details about a message type the Cloud API doesn't support

***

### video?

> `optional` **video?**: `any`

Defined in: [src/models/IncomingMessage.ts:29](https://github.com/somosobra/whatsapp.js/blob/prod/src/models/IncomingMessage.ts#L29)

## Methods

### forward()

> **forward**(`to`): `Promise`\<[`MessageApiResponse`](../interfaces/MessageApiResponse.md) \| `null`\>

Defined in: [src/models/IncomingMessage.ts:141](https://github.com/somosobra/whatsapp.js/blob/prod/src/models/IncomingMessage.ts#L141)

Forwards the message to another recipient

#### Parameters

##### to

`string`

Recipient's phone number

#### Returns

`Promise`\<[`MessageApiResponse`](../interfaces/MessageApiResponse.md) \| `null`\>

API response

***

### markAsRead()

> **markAsRead**(): `Promise`\<`any`\>

Defined in: [src/models/IncomingMessage.ts:116](https://github.com/somosobra/whatsapp.js/blob/prod/src/models/IncomingMessage.ts#L116)

Marks the message as read

#### Returns

`Promise`\<`any`\>

API response

***

### react()

> **react**(`emoji`): `Promise`\<[`MessageApiResponse`](../interfaces/MessageApiResponse.md)\>

Defined in: [src/models/IncomingMessage.ts:94](https://github.com/somosobra/whatsapp.js/blob/prod/src/models/IncomingMessage.ts#L94)

Reacts to the message with an emoji

#### Parameters

##### emoji

`string`

Emoji to react with

#### Returns

`Promise`\<[`MessageApiResponse`](../interfaces/MessageApiResponse.md)\>

API response

***

### reply()

> **reply**(`payload`): `Promise`\<[`MessageApiResponse`](../interfaces/MessageApiResponse.md)\>

Defined in: [src/models/IncomingMessage.ts:79](https://github.com/somosobra/whatsapp.js/blob/prod/src/models/IncomingMessage.ts#L79)

Replies to the message, quoting it. Any recipient in the payload is ignored: the reply goes to the
sender, or to the group when the message was sent to one.

#### Parameters

##### payload

[`MessagePayload`](../interfaces/MessagePayload.md)

Content to send

#### Returns

`Promise`\<[`MessageApiResponse`](../interfaces/MessageApiResponse.md)\>

API response

***

### sendTypingIndicator()

> **sendTypingIndicator**(): `Promise`\<`any`\>

Defined in: [src/models/IncomingMessage.ts:128](https://github.com/somosobra/whatsapp.js/blob/prod/src/models/IncomingMessage.ts#L128)

Shows a typing indicator to the sender

#### Returns

`Promise`\<`any`\>

API response

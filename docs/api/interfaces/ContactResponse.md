---
layout: default
title: "Interface: ContactResponse"
parent: Interfaces
grand_parent: API Reference
---
[**@somosobra/whatsapp.js v3.0.0**](../README.md)

***

[@somosobra/whatsapp.js](../globals.md) / ContactResponse

# Interface: ContactResponse

Defined in: [src/types/message.ts:393](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L393)

## Properties

### input

> **input**: `string`

Defined in: [src/types/message.ts:395](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L395)

The recipient exactly as it was sent: phone number, BSUID or group ID

***

### parent\_user\_id?

> `optional` **parent\_user\_id?**: `string`

Defined in: [src/types/message.ts:400](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L400)

***

### user\_id?

> `optional` **user\_id?**: `string`

Defined in: [src/types/message.ts:399](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L399)

Only present when the message was sent to a BSUID

***

### wa\_id?

> `optional` **wa\_id?**: `string`

Defined in: [src/types/message.ts:397](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L397)

Only present when the message was sent to a phone number

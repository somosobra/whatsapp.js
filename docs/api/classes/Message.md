---
layout: default
title: "Class: Message"
parent: Classes
grand_parent: API Reference
---
[**@somosobra/whatsapp.js v3.0.0**](../README.md)

***

[@somosobra/whatsapp.js](../globals.md) / Message

# Class: Message

Defined in: [src/client/actions/Message.ts:26](https://github.com/somosobra/whatsapp.js/blob/prod/src/client/actions/Message.ts#L26)

## Constructors

### Constructor

> **new Message**(`client`): `Message`

Defined in: [src/client/actions/Message.ts:29](https://github.com/somosobra/whatsapp.js/blob/prod/src/client/actions/Message.ts#L29)

#### Parameters

##### client

[`Client`](Client.md)

#### Returns

`Message`

## Methods

### send()

> **send**(`message`): `Promise`\<[`MessageApiResponse`](../interfaces/MessageApiResponse.md)\>

Defined in: [src/client/actions/Message.ts:38](https://github.com/somosobra/whatsapp.js/blob/prod/src/client/actions/Message.ts#L38)

Sends a message through the WhatsApp API with flexible content options

#### Parameters

##### message

[`MessagePayload`](../interfaces/MessagePayload.md)

Message payload with various content options

#### Returns

`Promise`\<[`MessageApiResponse`](../interfaces/MessageApiResponse.md)\>

API response

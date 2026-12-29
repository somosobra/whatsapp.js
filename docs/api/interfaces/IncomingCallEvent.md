---
layout: default
title: "Interface: IncomingCallEvent"
parent: Interfaces
grand_parent: API Reference
---
[**@somosobra/whatsapp.js v3.0.1**](../README.md)

***

[@somosobra/whatsapp.js](../globals.md) / IncomingCallEvent

# Interface: IncomingCallEvent

Defined in: [src/types/calling.ts:43](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/calling.ts#L43)

Normalized shape of a single entry from the `calls` webhook field

## Indexable

> \[`key`: `string`\]: `unknown`

## Properties

### direction?

> `optional` **direction?**: `string`

Defined in: [src/types/calling.ts:55](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/calling.ts#L55)

***

### event

> **event**: `string`

Defined in: [src/types/calling.ts:53](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/calling.ts#L53)

***

### from?

> `optional` **from?**: `string`

Defined in: [src/types/calling.ts:46](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/calling.ts#L46)

Omitted when the user's phone number isn't available

***

### from\_parent\_user\_id?

> `optional` **from\_parent\_user\_id?**: `string`

Defined in: [src/types/calling.ts:48](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/calling.ts#L48)

***

### from\_user\_id?

> `optional` **from\_user\_id?**: `string`

Defined in: [src/types/calling.ts:47](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/calling.ts#L47)

***

### id

> **id**: `string`

Defined in: [src/types/calling.ts:44](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/calling.ts#L44)

***

### session?

> `optional` **session?**: [`CallSdpSession`](CallSdpSession.md)

Defined in: [src/types/calling.ts:56](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/calling.ts#L56)

***

### timestamp?

> `optional` **timestamp?**: `string`

Defined in: [src/types/calling.ts:54](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/calling.ts#L54)

***

### to?

> `optional` **to?**: `string`

Defined in: [src/types/calling.ts:50](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/calling.ts#L50)

Omitted when the user's phone number isn't available

***

### to\_parent\_user\_id?

> `optional` **to\_parent\_user\_id?**: `string`

Defined in: [src/types/calling.ts:52](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/calling.ts#L52)

***

### to\_user\_id?

> `optional` **to\_user\_id?**: `string`

Defined in: [src/types/calling.ts:51](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/calling.ts#L51)

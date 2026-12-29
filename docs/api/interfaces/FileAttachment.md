---
layout: default
title: "Interface: FileAttachment"
parent: Interfaces
grand_parent: API Reference
---
[**@somosobra/whatsapp.js v3.0.0**](../README.md)

***

[@somosobra/whatsapp.js](../globals.md) / FileAttachment

# Interface: FileAttachment

Defined in: [src/types/message.ts:26](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L26)

## Properties

### caption?

> `optional` **caption?**: `string`

Defined in: [src/types/message.ts:30](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L30)

***

### filename?

> `optional` **filename?**: `string`

Defined in: [src/types/message.ts:31](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L31)

***

### id?

> `optional` **id?**: `string`

Defined in: [src/types/message.ts:29](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L29)

***

### type

> **type**: `"image"` \| `"document"` \| `"audio"` \| `"video"` \| `"sticker"`

Defined in: [src/types/message.ts:27](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L27)

***

### url?

> `optional` **url?**: `string`

Defined in: [src/types/message.ts:28](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L28)

***

### voice?

> `optional` **voice?**: `boolean`

Defined in: [src/types/message.ts:36](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L36)

Audio only: send it as a voice message (waveform + play icon) instead of a regular audio file.
Requires an OGG file encoded with the OPUS codec.

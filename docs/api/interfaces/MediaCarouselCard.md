---
layout: default
title: "Interface: MediaCarouselCard"
parent: Interfaces
grand_parent: API Reference
---
[**@somosobra/whatsapp.js v3.0.0**](../README.md)

***

[@somosobra/whatsapp.js](../globals.md) / MediaCarouselCard

# Interface: MediaCarouselCard

Defined in: [src/types/message.ts:118](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L118)

Card with an image or video header and either one URL button or quick-reply buttons

## Properties

### action

> **action**: \{ `name`: `"cta_url"`; `parameters`: \{ `display_text`: `string`; `url`: `string`; \}; \} \| \{ `buttons`: `object`[]; \}

Defined in: [src/types/message.ts:128](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L128)

***

### body?

> `optional` **body?**: `object`

Defined in: [src/types/message.ts:127](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L127)

#### text

> **text**: `string`

***

### card\_index

> **card\_index**: `number`

Defined in: [src/types/message.ts:120](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L120)

Position of the card, starting at 0

***

### header

> **header**: `object`

Defined in: [src/types/message.ts:122](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L122)

#### image?

> `optional` **image?**: `object`

##### image.id?

> `optional` **id?**: `string`

##### image.link?

> `optional` **link?**: `string`

#### type

> **type**: `"image"` \| `"video"`

#### video?

> `optional` **video?**: `object`

##### video.id?

> `optional` **id?**: `string`

##### video.link?

> `optional` **link?**: `string`

***

### type

> **type**: `"cta_url"`

Defined in: [src/types/message.ts:121](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L121)

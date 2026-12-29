---
layout: default
title: "Interface: MessagePayload"
parent: Interfaces
grand_parent: API Reference
---
[**@somosobra/whatsapp.js v3.0.0**](../README.md)

***

[@somosobra/whatsapp.js](../globals.md) / MessagePayload

# Interface: MessagePayload

Defined in: [src/types/message.ts:245](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L245)

## Properties

### addressMessage?

> `optional` **addressMessage?**: [`AddressMessageData`](AddressMessageData.md)

Defined in: [src/types/message.ts:268](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L268)

***

### biz\_opaque\_callback\_data?

> `optional` **biz\_opaque\_callback\_data?**: `string`

Defined in: [src/types/message.ts:277](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L277)

***

### components?

> `optional` **components?**: [`Component`](../type-aliases/Component.md)[]

Defined in: [src/types/message.ts:257](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L257)

***

### content?

> `optional` **content?**: `string`

Defined in: [src/types/message.ts:254](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L254)

***

### context?

> `optional` **context?**: [`Context`](Context.md)

Defined in: [src/types/message.ts:261](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L261)

***

### embeds?

> `optional` **embeds?**: [`Embed`](Embed.md)[]

Defined in: [src/types/message.ts:262](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L262)

***

### files?

> `optional` **files?**: [`FileAttachment`](FileAttachment.md)[]

Defined in: [src/types/message.ts:258](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L258)

***

### flow?

> `optional` **flow?**: [`FlowData`](FlowData.md)

Defined in: [src/types/message.ts:267](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L267)

***

### interactive?

> `optional` **interactive?**: [`InteractiveData`](InteractiveData.md)

Defined in: [src/types/message.ts:259](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L259)

***

### locationRequest?

> `optional` **locationRequest?**: `object`

Defined in: [src/types/message.ts:264](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L264)

#### body

> **body**: `string`

***

### preview\_url?

> `optional` **preview\_url?**: `boolean`

Defined in: [src/types/message.ts:255](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L255)

***

### product?

> `optional` **product?**: [`ProductData`](ProductData.md)

Defined in: [src/types/message.ts:269](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L269)

***

### productList?

> `optional` **productList?**: `object`

Defined in: [src/types/message.ts:270](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L270)

#### body

> **body**: `string`

#### catalog\_id

> **catalog\_id**: `string`

#### footer?

> `optional` **footer?**: `string`

#### header?

> `optional` **header?**: `string`

#### sections

> **sections**: [`ProductListSection`](ProductListSection.md)[]

***

### reaction?

> `optional` **reaction?**: [`ReactionData`](ReactionData.md)

Defined in: [src/types/message.ts:260](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L260)

***

### recipient?

> `optional` **recipient?**: `string`

Defined in: [src/types/message.ts:252](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L252)

Recipient's business-scoped user ID (BSUID, e.g. "US.13491208655302741918"). Use it to message users
who adopted a username and whose phone number isn't available to you.

***

### recipient\_type?

> `optional` **recipient\_type?**: `"individual"` \| `"group"`

Defined in: [src/types/message.ts:253](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L253)

***

### template?

> `optional` **template?**: [`TemplateData`](TemplateData.md)

Defined in: [src/types/message.ts:256](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L256)

***

### to?

> `optional` **to?**: `string`

Defined in: [src/types/message.ts:247](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L247)

Recipient's phone number, or a group ID when `recipient_type` is "group". Takes precedence over `recipient`.

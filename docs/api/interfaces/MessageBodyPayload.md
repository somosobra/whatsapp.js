---
layout: default
title: "Interface: MessageBodyPayload"
parent: Interfaces
grand_parent: API Reference
---
[**@somosobra/whatsapp.js v3.0.1**](../README.md)

***

[@somosobra/whatsapp.js](../globals.md) / MessageBodyPayload

# Interface: MessageBodyPayload

Defined in: [src/types/message.ts:335](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L335)

## Properties

### audio?

> `optional` **audio?**: `object`

Defined in: [src/types/message.ts:364](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L364)

#### id?

> `optional` **id?**: `string`

#### link?

> `optional` **link?**: `string`

#### voice?

> `optional` **voice?**: `boolean`

***

### biz\_opaque\_callback\_data?

> `optional` **biz\_opaque\_callback\_data?**: `string`

Defined in: [src/types/message.ts:382](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L382)

***

### contacts?

> `optional` **contacts?**: [`ContactPayloadData`](ContactPayloadData.md)[]

Defined in: [src/types/message.ts:379](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L379)

***

### context?

> `optional` **context?**: [`Context`](Context.md)

Defined in: [src/types/message.ts:341](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L341)

***

### document?

> `optional` **document?**: `object`

Defined in: [src/types/message.ts:358](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L358)

#### caption?

> `optional` **caption?**: `string`

#### filename?

> `optional` **filename?**: `string`

#### id?

> `optional` **id?**: `string`

#### link?

> `optional` **link?**: `string`

***

### image?

> `optional` **image?**: `object`

Defined in: [src/types/message.ts:353](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L353)

#### caption?

> `optional` **caption?**: `string`

#### id?

> `optional` **id?**: `string`

#### link?

> `optional` **link?**: `string`

***

### interactive?

> `optional` **interactive?**: [`InteractiveData`](InteractiveData.md)

Defined in: [src/types/message.ts:380](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L380)

***

### location?

> `optional` **location?**: [`LocationData`](LocationData.md)

Defined in: [src/types/message.ts:378](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L378)

***

### messaging\_product

> **messaging\_product**: `string`

Defined in: [src/types/message.ts:336](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L336)

***

### reaction?

> `optional` **reaction?**: [`ReactionData`](ReactionData.md)

Defined in: [src/types/message.ts:381](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L381)

***

### recipient?

> `optional` **recipient?**: `string`

Defined in: [src/types/message.ts:339](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L339)

***

### recipient\_type?

> `optional` **recipient\_type?**: `string`

Defined in: [src/types/message.ts:337](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L337)

***

### sticker?

> `optional` **sticker?**: `object`

Defined in: [src/types/message.ts:374](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L374)

#### id?

> `optional` **id?**: `string`

#### link?

> `optional` **link?**: `string`

***

### template?

> `optional` **template?**: `object`

Defined in: [src/types/message.ts:346](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L346)

#### components?

> `optional` **components?**: [`TemplateComponent`](TemplateComponent.md)[]

#### language

> **language**: `object`

##### language.code

> **code**: [`LanguageCode`](../enumerations/LanguageCode.md)

#### name

> **name**: `string`

***

### text?

> `optional` **text?**: `object`

Defined in: [src/types/message.ts:342](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L342)

#### body

> **body**: `string`

#### preview\_url?

> `optional` **preview\_url?**: `boolean`

***

### to?

> `optional` **to?**: `string`

Defined in: [src/types/message.ts:338](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L338)

***

### type

> **type**: [`MessageType`](../type-aliases/MessageType.md)

Defined in: [src/types/message.ts:340](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L340)

***

### video?

> `optional` **video?**: `object`

Defined in: [src/types/message.ts:369](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L369)

#### caption?

> `optional` **caption?**: `string`

#### id?

> `optional` **id?**: `string`

#### link?

> `optional` **link?**: `string`

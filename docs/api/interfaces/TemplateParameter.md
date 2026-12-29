---
layout: default
title: "Interface: TemplateParameter"
parent: Interfaces
grand_parent: API Reference
---
[**@somosobra/whatsapp.js v3.0.0**](../README.md)

***

[@somosobra/whatsapp.js](../globals.md) / TemplateParameter

# Interface: TemplateParameter

Defined in: [src/types/message.ts:63](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L63)

## Properties

### action?

> `optional` **action?**: `object`

Defined in: [src/types/message.ts:100](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L100)

#### catalog\_id?

> `optional` **catalog\_id?**: `string`

#### flow\_action\_data?

> `optional` **flow\_action\_data?**: `object`

##### flow\_action\_data.data?

> `optional` **data?**: `Record`\<`string`, `any`\>

##### flow\_action\_data.screen?

> `optional` **screen?**: `string`

#### flow\_token?

> `optional` **flow\_token?**: `string`

#### link?

> `optional` **link?**: `string`

#### product\_retailer\_id?

> `optional` **product\_retailer\_id?**: `string`

#### thumbnail\_product\_retailer\_id?

> `optional` **thumbnail\_product\_retailer\_id?**: `string`

***

### currency?

> `optional` **currency?**: `object`

Defined in: [src/types/message.ts:69](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L69)

#### amount\_1000

> **amount\_1000**: `number`

#### code

> **code**: `string`

#### fallback\_value

> **fallback\_value**: `string`

***

### date\_time?

> `optional` **date\_time?**: `object`

Defined in: [src/types/message.ts:74](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L74)

#### calendar?

> `optional` **calendar?**: `"GREGORIAN"`

#### day\_of\_month?

> `optional` **day\_of\_month?**: `number`

#### day\_of\_week?

> `optional` **day\_of\_week?**: `number`

#### fallback\_value

> **fallback\_value**: `string`

#### hour?

> `optional` **hour?**: `number`

#### minute?

> `optional` **minute?**: `number`

#### month?

> `optional` **month?**: `number`

#### year?

> `optional` **year?**: `number`

***

### document?

> `optional` **document?**: `object`

Defined in: [src/types/message.ts:87](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L87)

#### link

> **link**: `string`

***

### group\_id?

> `optional` **group\_id?**: `string`

Defined in: [src/types/message.ts:67](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L67)

WhatsApp group ID, used by the "group_id" parameter type to send a group invite link template

***

### image?

> `optional` **image?**: `object`

Defined in: [src/types/message.ts:84](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L84)

#### link

> **link**: `string`

***

### location?

> `optional` **location?**: `object`

Defined in: [src/types/message.ts:93](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L93)

#### address?

> `optional` **address?**: `string`

#### latitude

> **latitude**: `string` \| `number`

#### longitude

> **longitude**: `string` \| `number`

#### name?

> `optional` **name?**: `string`

***

### parameter\_name?

> `optional` **parameter\_name?**: `string`

Defined in: [src/types/message.ts:68](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L68)

***

### payload?

> `optional` **payload?**: `string`

Defined in: [src/types/message.ts:99](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L99)

***

### text?

> `optional` **text?**: `string`

Defined in: [src/types/message.ts:65](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L65)

***

### type

> **type**: `"text"` \| `"image"` \| `"document"` \| `"video"` \| `"location"` \| `"currency"` \| `"date_time"` \| `"payload"` \| `"action"` \| `"group_id"`

Defined in: [src/types/message.ts:64](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L64)

***

### video?

> `optional` **video?**: `object`

Defined in: [src/types/message.ts:90](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L90)

#### link

> **link**: `string`

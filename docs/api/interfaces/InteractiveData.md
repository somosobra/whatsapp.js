---
layout: default
title: "Interface: InteractiveData"
parent: Interfaces
grand_parent: API Reference
---
[**@somosobra/whatsapp.js v3.0.1**](../README.md)

***

[@somosobra/whatsapp.js](../globals.md) / InteractiveData

# Interface: InteractiveData

Defined in: [src/types/message.ts:142](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L142)

## Properties

### action?

> `optional` **action?**: `object`

Defined in: [src/types/message.ts:181](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L181)

#### button?

> `optional` **button?**: `string`

#### buttons?

> `optional` **buttons?**: `object`[]

#### cards?

> `optional` **cards?**: [`CarouselCard`](../type-aliases/CarouselCard.md)[]

Cards of a "carousel" message (2 to 10)

#### catalog\_id?

> `optional` **catalog\_id?**: `string`

#### flow\_action?

> `optional` **flow\_action?**: `"navigate"` \| `"data_exchange"`

#### flow\_action\_payload?

> `optional` **flow\_action\_payload?**: `object`

##### flow\_action\_payload.data?

> `optional` **data?**: `Record`\<`string`, `any`\>

##### flow\_action\_payload.screen?

> `optional` **screen?**: `string`

#### flow\_cta?

> `optional` **flow\_cta?**: `string`

#### flow\_id?

> `optional` **flow\_id?**: `string`

#### flow\_message\_version?

> `optional` **flow\_message\_version?**: `string`

#### flow\_token?

> `optional` **flow\_token?**: `string`

#### name?

> `optional` **name?**: `string`

#### parameters?

> `optional` **parameters?**: `object`

##### Index Signature

\[`key`: `string`\]: `unknown`

##### parameters.display\_text?

> `optional` **display\_text?**: `string`

Button label ("cta_url", "voice_call")

##### parameters.payload?

> `optional` **payload?**: `string`

Value returned in the call webhook's `cta_payload` ("voice_call")

##### parameters.thumbnail\_product\_retailer\_id?

> `optional` **thumbnail\_product\_retailer\_id?**: `string`

Product whose image is used as thumbnail ("catalog_message")

##### parameters.ttl\_minutes?

> `optional` **ttl\_minutes?**: `number`

Minutes the call button stays active, 1 to 43200 ("voice_call")

##### parameters.url?

> `optional` **url?**: `string`

Button URL ("cta_url")

#### product\_retailer\_id?

> `optional` **product\_retailer\_id?**: `string`

#### sections?

> `optional` **sections?**: `object`[]

#### sections\_product\_list?

> `optional` **sections\_product\_list?**: `object`[]

***

### body?

> `optional` **body?**: `object`

Defined in: [src/types/message.ts:175](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L175)

Optional for "product" and "call_permission_request"; required for every other type

#### text

> **text**: `string`

***

### footer?

> `optional` **footer?**: `object`

Defined in: [src/types/message.ts:178](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L178)

#### text

> **text**: `string`

***

### header?

> `optional` **header?**: `object`

Defined in: [src/types/message.ts:158](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L158)

#### document?

> `optional` **document?**: `object`

##### document.id?

> `optional` **id?**: `string`

##### document.link?

> `optional` **link?**: `string`

#### image?

> `optional` **image?**: `object`

##### image.id?

> `optional` **id?**: `string`

##### image.link?

> `optional` **link?**: `string`

#### text?

> `optional` **text?**: `string`

#### type

> **type**: `"text"` \| `"image"` \| `"document"` \| `"video"` \| `"location"`

#### video?

> `optional` **video?**: `object`

##### video.id?

> `optional` **id?**: `string`

##### video.link?

> `optional` **link?**: `string`

***

### type

> **type**: `"text"` \| `"button"` \| `"flow"` \| `"cta_url"` \| `"product"` \| `"list"` \| `"product_list"` \| `"location_request_message"` \| `"address_message"` \| `"carousel"` \| `"catalog_message"` \| `"voice_call"` \| `"call_permission_request"` \| `"request_contact_info"`

Defined in: [src/types/message.ts:143](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L143)

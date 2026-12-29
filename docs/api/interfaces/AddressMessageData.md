---
layout: default
title: "Interface: AddressMessageData"
parent: Interfaces
grand_parent: API Reference
---
[**@somosobra/whatsapp.js v3.0.1**](../README.md)

***

[@somosobra/whatsapp.js](../globals.md) / AddressMessageData

# Interface: AddressMessageData

Defined in: [src/types/message.ts:299](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L299)

## Properties

### body

> **body**: `string`

Defined in: [src/types/message.ts:301](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L301)

Text shown above the address form

***

### country

> **country**: `string`

Defined in: [src/types/message.ts:303](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L303)

ISO country code. Meta currently supports address messages in India ("IN") only.

***

### saved\_addresses?

> `optional` **saved\_addresses?**: `object`[]

Defined in: [src/types/message.ts:317](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L317)

#### id

> **id**: `string`

#### value

> **value**: `object`

##### value.address?

> `optional` **address?**: `string`

##### value.building\_name?

> `optional` **building\_name?**: `string`

##### value.city?

> `optional` **city?**: `string`

##### value.floor\_number?

> `optional` **floor\_number?**: `string`

##### value.in\_pin\_code?

> `optional` **in\_pin\_code?**: `string`

##### value.landmark\_area?

> `optional` **landmark\_area?**: `string`

##### value.name?

> `optional` **name?**: `string`

##### value.phone\_number?

> `optional` **phone\_number?**: `string`

##### value.state?

> `optional` **state?**: `string`

##### value.tower\_number?

> `optional` **tower\_number?**: `string`

***

### values?

> `optional` **values?**: `object`

Defined in: [src/types/message.ts:304](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L304)

#### address?

> `optional` **address?**: `string`

#### building\_name?

> `optional` **building\_name?**: `string`

#### city?

> `optional` **city?**: `string`

#### floor\_number?

> `optional` **floor\_number?**: `string`

#### house\_number?

> `optional` **house\_number?**: `string`

#### in\_pin\_code?

> `optional` **in\_pin\_code?**: `string`

#### landmark\_area?

> `optional` **landmark\_area?**: `string`

#### name?

> `optional` **name?**: `string`

#### phone\_number?

> `optional` **phone\_number?**: `string`

#### state?

> `optional` **state?**: `string`

#### tower\_number?

> `optional` **tower\_number?**: `string`

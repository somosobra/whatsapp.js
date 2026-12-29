---
layout: default
title: "Interface: AddressMessagePayload"
parent: Interfaces
grand_parent: API Reference
---
[**@somosobra/whatsapp.js v3.0.0**](../README.md)

***

[@somosobra/whatsapp.js](../globals.md) / AddressMessagePayload

# Interface: AddressMessagePayload

Defined in: [src/types/message.ts:443](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L443)

## Properties

### interactive

> **interactive**: `object`

Defined in: [src/types/message.ts:448](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L448)

#### action

> **action**: `object`

##### action.name

> **name**: `"address_message"`

##### action.parameters

> **parameters**: `Omit`\<[`AddressMessageData`](AddressMessageData.md), `"body"`\>

#### body

> **body**: `object`

##### body.text

> **text**: `string`

#### type

> **type**: `"address_message"`

***

### messaging\_product

> **messaging\_product**: `string`

Defined in: [src/types/message.ts:444](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L444)

***

### recipient\_type

> **recipient\_type**: `string`

Defined in: [src/types/message.ts:445](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L445)

***

### to

> **to**: `string`

Defined in: [src/types/message.ts:446](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L446)

***

### type

> **type**: `"interactive"`

Defined in: [src/types/message.ts:447](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/message.ts#L447)

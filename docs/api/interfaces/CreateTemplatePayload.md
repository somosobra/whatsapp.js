---
layout: default
title: "Interface: CreateTemplatePayload"
parent: Interfaces
grand_parent: API Reference
---
[**@somosobra/whatsapp.js v3.0.1**](../README.md)

***

[@somosobra/whatsapp.js](../globals.md) / CreateTemplatePayload

# Interface: CreateTemplatePayload

Defined in: [src/types/templates.ts:53](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/templates.ts#L53)

## Properties

### allow\_category\_change?

> `optional` **allow\_category\_change?**: `boolean`

Defined in: [src/types/templates.ts:61](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/templates.ts#L61)

Whether Meta may automatically recategorize the template instead of rejecting it

***

### category

> **category**: [`TemplateCategory`](../type-aliases/TemplateCategory.md)

Defined in: [src/types/templates.ts:58](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/templates.ts#L58)

***

### components

> **components**: [`TemplateCreationComponent`](TemplateCreationComponent.md)[]

Defined in: [src/types/templates.ts:59](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/templates.ts#L59)

***

### language

> **language**: `string`

Defined in: [src/types/templates.ts:57](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/templates.ts#L57)

Template language code (e.g. "en_US")

***

### name

> **name**: `string`

Defined in: [src/types/templates.ts:55](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/templates.ts#L55)

Lowercase letters, numbers and underscores only

---
layout: default
title: "Interface: TemplateCreationComponent"
parent: Interfaces
grand_parent: API Reference
---
[**@somosobra/whatsapp.js v3.0.1**](../README.md)

***

[@somosobra/whatsapp.js](../globals.md) / TemplateCreationComponent

# Interface: TemplateCreationComponent

Defined in: [src/types/templates.ts:41](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/templates.ts#L41)

A component within a template's structure, as sent to / returned from the Business Management API.

## Properties

### buttons?

> `optional` **buttons?**: [`TemplateCreationButton`](TemplateCreationButton.md)[]

Defined in: [src/types/templates.ts:50](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/templates.ts#L50)

***

### example?

> `optional` **example?**: `object`

Defined in: [src/types/templates.ts:45](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/templates.ts#L45)

#### body\_text?

> `optional` **body\_text?**: `string`[][]

#### header\_handle?

> `optional` **header\_handle?**: `string`[]

#### header\_text?

> `optional` **header\_text?**: `string`[]

***

### format?

> `optional` **format?**: `"TEXT"` \| `"IMAGE"` \| `"VIDEO"` \| `"DOCUMENT"` \| `"LOCATION"`

Defined in: [src/types/templates.ts:43](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/templates.ts#L43)

***

### text?

> `optional` **text?**: `string`

Defined in: [src/types/templates.ts:44](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/templates.ts#L44)

***

### type

> **type**: `"HEADER"` \| `"BODY"` \| `"FOOTER"` \| `"BUTTONS"`

Defined in: [src/types/templates.ts:42](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/templates.ts#L42)

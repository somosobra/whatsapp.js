---
layout: default
title: "Interface: DeleteTemplateParams"
parent: Interfaces
grand_parent: API Reference
---
[**@somosobra/whatsapp.js v3.0.0**](../README.md)

***

[@somosobra/whatsapp.js](../globals.md) / DeleteTemplateParams

# Interface: DeleteTemplateParams

Defined in: [src/types/templates.ts:114](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/templates.ts#L114)

## Properties

### hsm\_id?

> `optional` **hsm\_id?**: `string`

Defined in: [src/types/templates.ts:118](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/templates.ts#L118)

Template ID; when provided, only that language variant is deleted

***

### name

> **name**: `string`

Defined in: [src/types/templates.ts:116](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/templates.ts#L116)

Template name. Deletes every language variant unless hsm_id narrows it to one.

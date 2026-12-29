---
layout: default
title: "Function: isBusinessScopedUserId()"
parent: Functions
grand_parent: API Reference
---
[**@somosobra/whatsapp.js v3.0.1**](../README.md)

***

[@somosobra/whatsapp.js](../globals.md) / isBusinessScopedUserId

# Function: isBusinessScopedUserId()

> **isBusinessScopedUserId**(`value`): `boolean`

Defined in: [src/utils/recipient.ts:11](https://github.com/somosobra/whatsapp.js/blob/prod/src/utils/recipient.ts#L11)

Checks whether a value is a business-scoped user ID (BSUID), the identifier Meta uses for users who
adopted a username and whose phone number may not be available.
Reference: https://developers.facebook.com/documentation/business-messaging/whatsapp/business-scoped-user-ids

## Parameters

### value

`string`

Value to check

## Returns

`boolean`

true for BSUIDs ("US.13491208655302741918") and parent BSUIDs ("US.ENT.11815799212886844830")

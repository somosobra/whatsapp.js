---
layout: default
title: "Interface: ClientOptions"
parent: Interfaces
grand_parent: API Reference
---
[**@somosobra/whatsapp.js v3.0.0**](../README.md)

***

[@somosobra/whatsapp.js](../globals.md) / ClientOptions

# Interface: ClientOptions

Defined in: [src/types/client.ts:1](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/client.ts#L1)

## Properties

### accessToken

> **accessToken**: `string`

Defined in: [src/types/client.ts:3](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/client.ts#L3)

***

### apiVersion?

> `optional` **apiVersion?**: `string`

Defined in: [src/types/client.ts:13](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/client.ts#L13)

Graph API version to call (e.g. "v28.0"). Defaults to the version this release was built and tested
against, exported as `GRAPH_API_VERSION`. Override it only to try a newer version ahead of a release.

***

### phoneId

> **phoneId**: `string`

Defined in: [src/types/client.ts:2](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/client.ts#L2)

***

### wabaId?

> `optional` **wabaId?**: `string`

Defined in: [src/types/client.ts:8](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/client.ts#L8)

WhatsApp Business Account ID. Required only for WABA-scoped features: listing every
phone number on the account, and managing message templates and Flows.

***

### webhook?

> `optional` **webhook?**: `object`

Defined in: [src/types/client.ts:14](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/client.ts#L14)

#### appSecret?

> `optional` **appSecret?**: `string`

App secret (found in the Meta App Dashboard). When provided, every incoming webhook
request is validated against its `X-Hub-Signature-256` header before being processed,
and requests with a missing or invalid signature are rejected with a 401 response.
Strongly recommended for any webhook endpoint reachable from the public internet.

#### autoStart?

> `optional` **autoStart?**: `boolean`

#### port?

> `optional` **port?**: `number`

#### verifyToken

> **verifyToken**: `string`

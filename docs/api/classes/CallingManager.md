---
layout: default
title: "Class: CallingManager"
parent: Classes
grand_parent: API Reference
---
[**@somosobra/whatsapp.js v3.0.0**](../README.md)

***

[@somosobra/whatsapp.js](../globals.md) / CallingManager

# Class: CallingManager

Defined in: [src/client/actions/Calling.ts:21](https://github.com/somosobra/whatsapp.js/blob/prod/src/client/actions/Calling.ts#L21)

Manages WhatsApp Business Calling: initiating and controlling calls, and calling
settings, via the `calls` and `settings` endpoints.

The Calling API is a newer, still-evolving part of the Cloud API — treat this manager
as beta. Method shapes follow Meta's published documentation as closely as possible,
but field names/behavior may still change on Meta's side.

## Constructors

### Constructor

> **new CallingManager**(`client`): `CallingManager`

Defined in: [src/client/actions/Calling.ts:24](https://github.com/somosobra/whatsapp.js/blob/prod/src/client/actions/Calling.ts#L24)

#### Parameters

##### client

[`Client`](Client.md)

#### Returns

`CallingManager`

## Methods

### accept()

> **accept**(`callId`, `session`): `Promise`\<[`CallActionResponse`](../interfaces/CallActionResponse.md)\>

Defined in: [src/client/actions/Calling.ts:63](https://github.com/somosobra/whatsapp.js/blob/prod/src/client/actions/Calling.ts#L63)

Accepts an incoming call.

#### Parameters

##### callId

`string`

Call ID, from the incoming `calls` webhook event

##### session

[`CallSdpSession`](../interfaces/CallSdpSession.md)

SDP answer

#### Returns

`Promise`\<[`CallActionResponse`](../interfaces/CallActionResponse.md)\>

API response

***

### connect()

> **connect**(`to`, `session?`): `Promise`\<[`InitiateCallResponse`](../interfaces/InitiateCallResponse.md)\>

Defined in: [src/client/actions/Calling.ts:34](https://github.com/somosobra/whatsapp.js/blob/prod/src/client/actions/Calling.ts#L34)

Initiates a business-to-user call.

#### Parameters

##### to

`string`

Recipient's WhatsApp ID (phone number, international format, no leading "+") or business-scoped user ID (BSUID)

##### session?

[`CallSdpSession`](../interfaces/CallSdpSession.md)

Optional SDP offer to send with the call request

#### Returns

`Promise`\<[`InitiateCallResponse`](../interfaces/InitiateCallResponse.md)\>

The initiated call's ID

***

### getSettings()

> **getSettings**(): `Promise`\<[`CallingSettings`](../interfaces/CallingSettings.md) \| `undefined`\>

Defined in: [src/client/actions/Calling.ts:106](https://github.com/somosobra/whatsapp.js/blob/prod/src/client/actions/Calling.ts#L106)

Gets the phone number's current calling settings.

#### Returns

`Promise`\<[`CallingSettings`](../interfaces/CallingSettings.md) \| `undefined`\>

The calling settings, if calling has been configured for this number

***

### preAccept()

> **preAccept**(`callId`, `session`): `Promise`\<[`CallActionResponse`](../interfaces/CallActionResponse.md)\>

Defined in: [src/client/actions/Calling.ts:53](https://github.com/somosobra/whatsapp.js/blob/prod/src/client/actions/Calling.ts#L53)

Sends a pre-accept SDP answer for an incoming call, before fully accepting it.

#### Parameters

##### callId

`string`

Call ID, from the incoming `calls` webhook event

##### session

[`CallSdpSession`](../interfaces/CallSdpSession.md)

SDP answer

#### Returns

`Promise`\<[`CallActionResponse`](../interfaces/CallActionResponse.md)\>

API response

***

### reject()

> **reject**(`callId`): `Promise`\<[`CallActionResponse`](../interfaces/CallActionResponse.md)\>

Defined in: [src/client/actions/Calling.ts:72](https://github.com/somosobra/whatsapp.js/blob/prod/src/client/actions/Calling.ts#L72)

Rejects an incoming call.

#### Parameters

##### callId

`string`

Call ID, from the incoming `calls` webhook event

#### Returns

`Promise`\<[`CallActionResponse`](../interfaces/CallActionResponse.md)\>

API response

***

### terminate()

> **terminate**(`callId`): `Promise`\<[`CallActionResponse`](../interfaces/CallActionResponse.md)\>

Defined in: [src/client/actions/Calling.ts:81](https://github.com/somosobra/whatsapp.js/blob/prod/src/client/actions/Calling.ts#L81)

Terminates an ongoing call.

#### Parameters

##### callId

`string`

Call ID

#### Returns

`Promise`\<[`CallActionResponse`](../interfaces/CallActionResponse.md)\>

API response

***

### updateSettings()

> **updateSettings**(`settings`): `Promise`\<[`CallSettingsSuccessResponse`](../interfaces/CallSettingsSuccessResponse.md)\>

Defined in: [src/client/actions/Calling.ts:120](https://github.com/somosobra/whatsapp.js/blob/prod/src/client/actions/Calling.ts#L120)

Updates the phone number's calling settings.

#### Parameters

##### settings

[`CallingSettings`](../interfaces/CallingSettings.md)

Settings to update

#### Returns

`Promise`\<[`CallSettingsSuccessResponse`](../interfaces/CallSettingsSuccessResponse.md)\>

API response

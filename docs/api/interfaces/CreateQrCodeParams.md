---
layout: default
title: "Interface: CreateQrCodeParams"
parent: Interfaces
grand_parent: API Reference
---
[**@somosobra/whatsapp.js v3.0.0**](../README.md)

***

[@somosobra/whatsapp.js](../globals.md) / CreateQrCodeParams

# Interface: CreateQrCodeParams

Defined in: [src/types/qrCodes.ts:17](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/qrCodes.ts#L17)

## Properties

### generateQrImage?

> `optional` **generateQrImage?**: [`QrCodeImageFormat`](../type-aliases/QrCodeImageFormat.md)

Defined in: [src/types/qrCodes.ts:21](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/qrCodes.ts#L21)

When provided, the response includes a qr_image_url in this image format

***

### prefilledMessage

> **prefilledMessage**: `string`

Defined in: [src/types/qrCodes.ts:19](https://github.com/somosobra/whatsapp.js/blob/prod/src/types/qrCodes.ts#L19)

Message pre-filled in the chat when a user scans the code or opens the link (max 140 characters)

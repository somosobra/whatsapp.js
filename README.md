<div align="center">

# whatsapp.js

**The WhatsApp Cloud API for Node.js, without the boilerplate.**

Send messages, receive webhooks and manage your WhatsApp Business account from one typed package with zero dependencies.

[![npm version](https://img.shields.io/npm/v/@somosobra/whatsapp.js.svg)](https://www.npmjs.com/package/@somosobra/whatsapp.js)
[![CI](https://github.com/somosobra/whatsapp.js/actions/workflows/ci.yml/badge.svg?branch=prod)](https://github.com/somosobra/whatsapp.js/actions/workflows/ci.yml)
[![Graph API](https://img.shields.io/badge/Graph_API-v27.0-25D366.svg)](./VERSIONING.md)
[![Dependencies](https://img.shields.io/badge/dependencies-0-brightgreen.svg)](./package.json)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)

[Quick start](#quick-start) · [Guide](#guide) · [API reference](https://somosobra.github.io/whatsapp.js/) · [Changelog](./CHANGELOG.md)

</div>

```ts
import { Client } from "@somosobra/whatsapp.js";

const client = new Client({
  phoneId: "YOUR_PHONE_ID",
  accessToken: "YOUR_ACCESS_TOKEN",
  webhook: { verifyToken: "YOUR_VERIFY_TOKEN", port: 3000 },
});

client.on("message.received", async (message) => {
  if (message.text) {
    await message.reply({ content: `You said: ${message.text}` });
  }
});
```

That's a complete bot. It starts the server, answers Meta's verification request, parses each webhook and replies quoting the original message.

## Why whatsapp.js

- **One method for every message.** Text, media, templates, buttons, lists, Flows, products and more go through `client.message.send()`.
- **Webhooks included.** A built-in server with Meta's verification handshake, signature validation and one event per thing that happens.
- **Mistakes surface early.** Payloads are typed and checked before they leave your server, and Meta's error codes come with an explanation.
- **More than messages.** Manage templates, Flows, groups, calls, phone numbers, QR codes, media and blocked users with the same client.
- **Ready for usernames.** WhatsApp users can now hide their phone number. Replies keep working, and you can message them by user ID.
- **Predictable upgrades.** Each major version targets one Graph API version, so a minor update never changes the API you call.

### What it saves you

A message with two buttons, calling the API directly:

```js
await fetch(`https://graph.facebook.com/v27.0/${phoneId}/messages`, {
  method: "POST",
  headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" },
  body: JSON.stringify({
    messaging_product: "whatsapp",
    recipient_type: "individual",
    to: "15551234567",
    type: "interactive",
    interactive: {
      type: "button",
      body: { text: "Your table is booked for 9 PM. Will you make it?" },
      action: {
        buttons: [
          { type: "reply", reply: { id: "confirm", title: "Confirm" } },
          { type: "reply", reply: { id: "cancel", title: "Cancel" } },
        ],
      },
    },
  }),
});
// ...then check the status, parse the error and look up what its code means
```

The same message with whatsapp.js:

```ts
import { ButtonBuilder } from "@somosobra/whatsapp.js";

await client.message.send({
  to: "15551234567",
  embeds: [{ body: "Your table is booked for 9 PM. Will you make it?" }],
  components: [
    new ButtonBuilder({ type: "reply", id: "confirm", text: "Confirm" }),
    new ButtonBuilder({ type: "reply", id: "cancel", text: "Cancel" }),
  ],
});
```

## Quick start

### 1. Install

```bash
npm install @somosobra/whatsapp.js
```

Works with Node.js 18 or later, in TypeScript and JavaScript, with `import` and `require`.

### 2. Get your credentials

Create an app in the [Meta App Dashboard](https://developers.facebook.com/apps) and add WhatsApp to it. Meta's [getting started guide](https://developers.facebook.com/documentation/business-messaging/whatsapp/get-started) walks you through it. You need the **phone number ID** and an **access token**.

### 3. Send your first message

```ts
import { Client, LanguageCode } from "@somosobra/whatsapp.js";

const client = new Client({
  phoneId: "YOUR_PHONE_ID",
  accessToken: "YOUR_ACCESS_TOKEN",
});

await client.message.send({
  to: "15551234567", // country code + number
  template: { name: "hello_world", language: LanguageCode.en_US },
});
```

> **The 24-hour window.** You can send any type of message during the 24 hours after a user last wrote to you or called you. Outside that window, WhatsApp only delivers approved templates.

### 4. Receive messages

Add `webhook` to the client, as in the first example, and make the port reachable from the internet. Then, in your app's WhatsApp settings, enter that URL and your verify token, and subscribe to the `messages` field.

## Guide

- [Sending messages](#sending-messages)
- [Receiving messages](#receiving-messages)
- [Waiting for an answer](#waiting-for-an-answer)
- [Users without a phone number](#users-without-a-phone-number)
- [Securing your webhook](#securing-your-webhook)
- [Handling errors](#handling-errors)
- [Managing your account](#managing-your-account)
- [Client options](#client-options)

### Sending messages

Everything goes through `client.message.send()`. What you include decides the type of message:

| To send | Include |
|---------|---------|
| Text | `content` |
| Image, video, audio, document or sticker | `files: [{ type, url }]` or `files: [{ type, id }]` |
| Voice message | `files: [{ type: "audio", id, voice: true }]` (OGG file with OPUS codec) |
| Template | `template: { name, language, components }` |
| Reply buttons or a link button | `embeds` + `components: [new ButtonBuilder(...)]` |
| List | `embeds` + `components: [new ListBuilder(...)]` |
| Location | `components: [new LocationBuilder(...)]` |
| Contact | `components: [new ContactBuilder(...)]` |
| Location request | `locationRequest: { body }` |
| Flow | `flow: { flow_id, flow_cta, body }` |
| One or several products | `product` or `productList` |
| Reaction | `reaction: { message_id, emoji }` |
| Carousel, catalog, call button, call permission or contact request | `interactive` ([see below](#other-interactive-types)) |

Add `context: { message_id }` to quote a message, or `recipient_type: "group"` to write to a [group](#managing-your-account).

#### Media

```ts
await client.message.send({
  to: "15551234567",
  files: [{ type: "image", url: "https://example.com/photo.jpg", caption: "Fresh out of the oven" }],
});
```

To send a file of your own, upload it first:

```ts
const { id } = await client.uploadMedia(buffer, "application/pdf", "invoice.pdf");

await client.message.send({
  to: "15551234567",
  files: [{ type: "document", id, filename: "invoice.pdf" }],
});
```

#### Templates with variables

```ts
import { LanguageCode } from "@somosobra/whatsapp.js";

await client.message.send({
  to: "15551234567",
  template: {
    name: "order_shipped",
    language: LanguageCode.en_US,
    components: [{ type: "body", parameters: [{ type: "text", text: "#1234" }] }],
  },
});
```

#### Lists

```ts
import { ListBuilder, RowBuilder } from "@somosobra/whatsapp.js";

const rows = new RowBuilder()
  .addRow({ id: "margherita", title: "Margherita", description: "Tomato, mozzarella, basil" })
  .addRow({ id: "pepperoni", title: "Pepperoni" });

await client.message.send({
  to: "15551234567",
  embeds: [{ body: "What would you like tonight?" }],
  components: [new ListBuilder({ title: "Pizzas", rows, buttonText: "See the menu" })],
});
```

#### Other interactive types

These use the structure Meta documents, passed through `interactive`:

| `type` | What it does |
|--------|--------------|
| `carousel` | Shows 2 to 10 cards, with media and buttons or with products |
| `catalog_message` | Opens your product catalog |
| `voice_call` | Adds a button to call your business on WhatsApp |
| `call_permission_request` | Asks for permission to call the user |
| `request_contact_info` | Asks the user to share their phone number |

```ts
await client.message.send({
  to: "15551234567",
  interactive: {
    type: "voice_call",
    body: { text: "Need help with your order?" },
    action: { name: "voice_call", parameters: { display_text: "Call us" } },
  },
});
```

### Receiving messages

```ts
client.on("message.received", async (message) => {
  await message.markAsRead();

  if (message.type === "image") {
    const image = await client.downloadMediaById(message.image.id);
    console.log(`Received ${image.byteLength} bytes`);
  }

  if (message.text === "menu") {
    await message.react("🍕");
    await message.reply({ content: "Here's our menu: https://example.com/menu" });
  }
});

// Taps on buttons and list options
client.on("interaction.create", (interaction) => {
  const answer = interaction.interactive.button_reply ?? interaction.interactive.list_reply;
  console.log(`${interaction.from_user_id} chose ${answer?.id}`);
});
```

| Event | When it fires |
|-------|---------------|
| `ready` | The client connected and loaded your phone number's details |
| `message.received` | A user sent a message, of any type |
| `interaction.create` | A user tapped a button, chose a list option or completed a Flow |
| `message.reaction` | A user reacted to a message, or removed their reaction |
| `message.sent`, `message.delivered`, `message.read`, `message.failed` | The status of a message you sent changed |
| `status.updated` | Any other status, such as `played` for voice messages |
| `group.lifecycle_update`, `group.participants_update`, `group.settings_update`, `group.status_update` | Something changed in a group |
| `call.event` | A call started, connected or ended (requires the `calls` webhook field) |
| `webhook.event` | Any other webhook field you subscribed to, as Meta sent it |

### Waiting for an answer

Ask something and wait for the next message, without keeping track of the conversation yourself:

```ts
client.on("message.received", async (message) => {
  if (message.text !== "book") return;

  await message.reply({ content: "Sure! What name should I use?" });

  try {
    const answer = await client.awaitMessage((next) => next.from_user_id === message.from_user_id, 60_000);
    await message.reply({ content: `Done, ${answer.text}. See you soon!` });
  } catch {
    await message.reply({ content: "I didn't get an answer. Write \"book\" to start again." });
  }
});
```

Messages caught this way don't fire `message.received`. To collect several, use `client.createMessageCollector({ filter, time, max })`.

### Users without a phone number

WhatsApp users can adopt a username and keep their phone number private. Their messages arrive without `from`, and Meta identifies them with a business-scoped user ID (BSUID) such as `US.13491208655302741918`.

`message.reply()` and `message.react()` already handle this. In your own code, identify users by `from_user_id`:

```ts
client.on("message.received", (message) => {
  console.log(message.from_user_id, message.profile?.username);
});

await client.message.send({
  recipient: "US.13491208655302741918",
  content: "Your order is on its way",
});
```

### Securing your webhook

Pass your app secret and every request is checked against Meta's signature. Anything that doesn't match gets a `401` and never reaches your code.

```ts
const client = new Client({
  phoneId: "YOUR_PHONE_ID",
  accessToken: "YOUR_ACCESS_TOKEN",
  webhook: {
    verifyToken: "YOUR_VERIFY_TOKEN",
    appSecret: "YOUR_APP_SECRET", // App Dashboard > App settings > Basic
    port: 3000,
  },
});
```

If you receive webhooks in your own server, run the same check yourself:

```ts
import { WebhookHandler } from "@somosobra/whatsapp.js";

const isValid = WebhookHandler.verifySignature(rawRequestBody, req.headers["x-hub-signature-256"], "YOUR_APP_SECRET");
```

### Handling errors

```ts
import { WhatsAppApiException, WhatsAppErrorCode } from "@somosobra/whatsapp.js";

try {
  await client.message.send({ to: "15551234567", content: "Hello!" });
} catch (error) {
  if (error instanceof WhatsAppApiException) {
    console.error(error.code, error.message, error.details, error.traceId);
  }
}

// Meta reports some failures later, through the webhook
client.on("message.failed", ({ id, errors }) => {
  if (errors?.[0]?.code === WhatsAppErrorCode.WAITING_TIME_FOR_INTERACTION) {
    console.log(`${id} was sent outside the 24-hour window. Send a template instead.`);
  }
});
```

### Managing your account

Templates, Flows and the list of phone numbers belong to your WhatsApp Business account, so they need `wabaId` in the [client options](#client-options).

<details>
<summary><b>Templates</b>: create, list, edit and delete</summary>

```ts
const template = await client.templates.create({
  name: "order_shipped",
  language: "en_US",
  category: "UTILITY",
  components: [
    {
      type: "BODY",
      text: "Your order {{1}} has shipped 📦",
      example: { body_text: [["#1234"]] },
    },
  ],
});

const { data: approved } = await client.templates.list({ status: "APPROVED" });

await client.templates.update(template.id, { category: "MARKETING" });
await client.templates.delete({ name: "order_shipped" });
```

</details>

<details>
<summary><b>Flows</b>: create, upload, publish and preview</summary>

```ts
const flow = await client.flows.create({
  name: "appointment_booking",
  categories: ["APPOINTMENT_BOOKING"],
});

await client.flows.updateJson(flow.id, JSON.stringify(flowJson));
const { preview } = await client.flows.getPreviewUrl(flow.id);
await client.flows.publish(flow.id);

// Send it
await client.message.send({
  to: "15551234567",
  flow: { flow_id: flow.id, flow_cta: "Book now", body: "Choose a day and time" },
});
```

</details>

<details>
<summary><b>Groups</b>: create, invite, approve members and send messages</summary>

Requires an Official Business Account. People join with an invite link.

```ts
await client.groups.create({ subject: "Support team", joinApprovalMode: "approval_required" });

// The new group's details arrive through this event
client.on("group.lifecycle_update", (event) => console.log(event));

const { data: groups } = await client.groups.list();
const groupId = groups[0].id;

const { invite_link } = await client.groups.getInviteLink(groupId);

const { data: requests } = await client.groups.getJoinRequests(groupId);
await client.groups.approveJoinRequests(groupId, requests.map((request) => request.join_request_id));

await client.message.send({ to: groupId, recipient_type: "group", content: "Welcome! 👋" });
```

</details>

<details>
<summary><b>Calls</b> (beta): call, answer and configure</summary>

```ts
await client.calling.updateSettings({ status: "ENABLED" });
await client.calling.connect("15551234567", { sdp_type: "offer", sdp: mySdpOffer });

// Subscribe to the "calls" webhook field to receive calls
client.on("call.event", async (call) => {
  if (call.event === "connect") {
    await client.calling.accept(call.id, { sdp_type: "answer", sdp: mySdpAnswer });
  }
});
```

</details>

<details>
<summary><b>Phone numbers</b>: list, verify and register</summary>

```ts
const { data: numbers } = await client.phoneNumbers.list();

await client.phoneNumbers.requestVerificationCode({ codeMethod: "SMS", language: "en" });
await client.phoneNumbers.verifyCode("123456");
await client.phoneNumbers.register("654321"); // your two-step verification PIN
```

</details>

<details>
<summary><b>Business profile, welcome message and commands</b></summary>

```ts
await client.updateBusinessProfile({ about: "Pizza until midnight 🍕" });

await client.conversationalAutomation.update({
  enableWelcomeMessage: true,
  commands: [{ command_name: "menu", command_description: "See the menu" }],
  prompts: ["Book a table", "Track my order"],
});
```

</details>

<details>
<summary><b>QR codes, blocked users and media</b></summary>

```ts
// A link and QR code that open a chat with the message already written
const qr = await client.qrCodes.create({ prefilledMessage: "Hi! I'd like to order", generateQrImage: "PNG" });
console.log(qr.deep_link_url, qr.qr_image_url);

await client.blockedUsers.block(["15551234567"]);
await client.blockedUsers.unblock(["15551234567"]);

const upload = await client.uploadMedia(buffer, "image/jpeg", "photo.jpg");
await client.deleteMedia(upload.id);
```

</details>

### Client options

| Option | Required | What it's for |
|--------|----------|---------------|
| `phoneId` | Yes | ID of the phone number you send from |
| `accessToken` | Yes | Access token from Meta |
| `wabaId` | For templates, Flows and listing numbers | WhatsApp Business account ID |
| `webhook.verifyToken` | To receive webhooks | The token you enter in the App Dashboard |
| `webhook.port` | No | Starts the built-in server on this port. Without it, call `client.startServer(port)` |
| `webhook.appSecret` | Recommended | Validates the signature of every webhook |
| `webhook.autoStart` | No | Set it to `false` to start the server yourself |
| `apiVersion` | No | Calls another Graph API version, to try it before we release support for it |

## Versions

| whatsapp.js | Graph API | Node.js |
|-------------|-----------|---------|
| 3.x | v27.0 | 18 or later |

Meta releases a new Graph API version every few months, and each one gets its own major version here. [VERSIONING.md](./VERSIONING.md) explains the rules.

**Coming from `@thejulianjara/whatsapp.js`?** This is the same package under its new name. The [changelog](./CHANGELOG.md#300---2026-12-29) covers how to migrate.

## Contributing

Bug reports and pull requests are welcome. For larger changes, [open an issue](https://github.com/somosobra/whatsapp.js/issues) first so we can discuss them.

```bash
git clone https://github.com/somosobra/whatsapp.js.git
cd whatsapp.js
pnpm install
pnpm run lint && pnpm run build && pnpm test
```

## Maintained by OBRA

[OBRA](https://somosobra.net) is a digital design and development studio. We build websites, online stores and custom software. If you need help with your WhatsApp integration, [get in touch](https://somosobra.net).

## License

[MIT](./LICENSE) © Julián Jara

<sub>This project isn't affiliated with or endorsed by Meta or WhatsApp.</sub>

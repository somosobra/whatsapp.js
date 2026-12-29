# Changelog

All notable changes to this package are documented here. The format is based on
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and version numbers follow the rules in
[VERSIONING.md](./VERSIONING.md).

## [3.0.3] - 2026-12-29

### Fixed

- Phone numbers are sent in one format wherever they are used. Messages, `blockedUsers.block()`,
  `blockedUsers.unblock()` and `groups.removeParticipants()` send a plus sign, the country code and the number:
  `+15551234567`. Messages used to go out without the plus sign, and Meta may then prepend the country code of your
  business number. The other methods sent the number as you wrote it.
- `calling.connect()` sends the same number without the plus sign, as Meta documents for that endpoint.
- Argentine mobile numbers go out without the 9 after the country code in all of these methods, as messages already did.
- A phone number without any digits throws `Invalid phone number`.

As before, numbers need their country code. The `input` field of the responses is the number as it was sent, so it now
has the new format too.

## [3.0.2] - 2026-12-29

### Fixed

- `message.react()` accepts every single emoji. It used to reject the ones made of several characters, such as 👍🏽, 👨‍👩‍👧
  and 🇦🇷, and to let some pairs through, such as ⭐⚡.
- Argentine mobile numbers in `to` give the same result however they are written. The 9 after the country code was
  removed from `5491155551234` but not from `+5491155551234` or `+54 9 11 5555-1234`. Now all of them are sent as
  `541155551234`.

## [3.0.1] - 2026-12-29

### Fixed

- The npm package no longer includes eight files left over from old versions. Nothing used them.

### Development

- Removed unused development dependencies and files, including a copy of the repository that was committed by mistake.

## [3.0.0] - 2026-12-29

**The package moved.** It is now maintained by [OBRA](https://somosobra.net) and published as
`@somosobra/whatsapp.js`. The old name, `@thejulianjara/whatsapp.js`, won't receive updates.

Targets Graph API **v27.0**.

### Migrating from `@thejulianjara/whatsapp.js`

```bash
npm uninstall @thejulianjara/whatsapp.js
npm install @somosobra/whatsapp.js
```

Then replace the package name in your imports and check the breaking changes below.

### Breaking changes

- The package name is now `@somosobra/whatsapp.js`.
- Requests go to Graph API v27.0 (previously v25.0).
- `IncomingMessage.from` can be `undefined`. Meta omits the phone number of users who adopted a username when it isn't
  available to your business. Use `from_user_id` to identify them.
- Replying or reacting to a group message now goes to the group. It used to go to the sender in private.
- Address messages require a `body` and are sent as an interactive message, the format Meta documents.
- Product messages no longer send an empty `body`. Use the new `body` and `footer` fields to add text.
- Types: `ContactResponse.wa_id`, `GroupParticipant.wa_id`, `GroupJoinRequest.wa_id`, `IncomingCallEvent.from`,
  `IncomingCallEvent.to` and `InteractiveData.body` are optional. `BlockUserEntry` and `BlockUserError` have `input`,
  `wa_id` and `user_id` instead of `user`. `address_message` is no longer a `MessageType`.

### Added

- Support for business-scoped user IDs (BSUIDs), the identifier of users who adopted a username:
  - Send messages to a BSUID with `recipient`. A BSUID passed as `to` works too.
  - `reply()` and `react()` use the BSUID when there is no phone number.
  - Block users, remove group participants and start calls by BSUID.
  - Webhook events include `from_user_id`, `from_parent_user_id`, `group_id` and the sender's `profile` (name and
    username). Status events include `recipient_user_id` and the related recipient fields.
  - `isBusinessScopedUserId()` tells BSUIDs and phone numbers apart.
- Interactive message types: `carousel` (media and product cards), `catalog_message`, `voice_call`,
  `call_permission_request` and `request_contact_info`.
- Voice messages, with `voice: true` on audio files.
- `system` and `unsupported` messages now include their content.
- `VOICE_CALL` and `REQUEST_CONTACT_INFO` template buttons.
- 17 error codes documented by Meta, such as `131062` (message can't be sent to a BSUID).
- `apiVersion` client option and `GRAPH_API_VERSION` export.
- [VERSIONING.md](./VERSIONING.md), which explains how releases follow Meta's API versions.

### Fixed

- Messages to groups. Letters were removed from the group ID, so messages went out to an invalid recipient.
- The `message.reaction` event now fires. Meta delivers reactions as messages, which the event didn't account for. They
  are still emitted as `message.received` too.
- Message collectors remove their listeners when they end.
- `message.send()` and `reply()` no longer modify the payload they receive.
- `ListBuilder` is now accepted in `components` from TypeScript, and embeds no longer require a `title` and `footer`.
- README examples for buttons, lists, templates and the typing indicator, which didn't work as written.

### Development

- Updated every development dependency, including TypeScript 6, ESLint 10 and Jest 30.

## [2.1.0] - 2026-08-17

Published as `@thejulianjara/whatsapp.js`, like every release below. Targets Graph API v25.0.

### Added

- Management APIs for groups, Flows, message templates, phone numbers, QR codes, conversational components and blocked
  users.
- Business Calling API (beta).
- Webhook signature verification (`X-Hub-Signature-256`).

## [1.3.8] - 2026-05-18

- Added `context` to interaction events.

## [1.3.7] - 2026-05-15

- Fixed embeds without a title sending an empty header.

## [1.3.6] - 2026-05-15

- Updated template types.

## [1.3.5] - 2026-05-13

- Replaced `flow_action_payload` with `flow_action_data` in template button parameters.

## [1.3.4] - 2026-05-13

- Added typing indicators, read receipts and more Flow support.

## [1.3.3] - 2026-05-11

- Added every template language supported by WhatsApp.

## [1.3.2] - 2026-05-08

- Added Flow buttons to templates, and `flow_name` and `mode` to Flow messages. Includes 1.3.0 and 1.3.1, which were
  tagged but not published to npm.

## [1.2.0] - 2026-04-23

- Added generated API docs and fixed message handling.

## [1.1.0] - 2026-04-22

- Added continuous integration and automated publishing.

## [1.0.0] - 2026-04-22

- First stable release.

[3.0.1]: https://github.com/somosobra/whatsapp.js/compare/v3.0.0...v3.0.1
[3.0.0]: https://github.com/somosobra/whatsapp.js/compare/v2.1.0...v3.0.0
[2.1.0]: https://github.com/somosobra/whatsapp.js/compare/v1.3.8...v2.1.0
[1.3.8]: https://github.com/somosobra/whatsapp.js/compare/v1.3.7...v1.3.8
[1.3.7]: https://github.com/somosobra/whatsapp.js/compare/v1.3.6...v1.3.7
[1.3.6]: https://github.com/somosobra/whatsapp.js/compare/v1.3.5...v1.3.6
[1.3.5]: https://github.com/somosobra/whatsapp.js/compare/v1.3.4...v1.3.5
[1.3.4]: https://github.com/somosobra/whatsapp.js/compare/v1.3.3...v1.3.4
[1.3.3]: https://github.com/somosobra/whatsapp.js/compare/v1.3.2...v1.3.3
[1.3.2]: https://github.com/somosobra/whatsapp.js/compare/v1.2.0...v1.3.2
[1.2.0]: https://github.com/somosobra/whatsapp.js/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/somosobra/whatsapp.js/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/somosobra/whatsapp.js/releases/tag/v1.0.0

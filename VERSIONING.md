# Versioning

`@somosobra/whatsapp.js` follows [Semantic Versioning](https://semver.org), with one extra rule that ties it to Meta:
**every major version targets exactly one Graph API version, and moving to another one is always a new major.**

You can tell which Graph API version you are calling from the major you have installed, and a `^` range never
switches it for you.

## Which Graph API version does my release use?

| Package | Graph API | Meta released it on | Meta retires it on |
|---------|-----------|---------------------|--------------------|
| 3.x     | v27.0     | 2026-11-04          | Not announced      |

It is also available in code:

```ts
import { GRAPH_API_VERSION } from "@somosobra/whatsapp.js";
```

Releases up to 2.1.0 were published as `@thejulianjara/whatsapp.js` and target v25.0, which Meta retires on 2028-07-29.

## Which number goes up?

| What happened | Bump | Example |
|---------------|------|---------|
| Meta released a Graph API version and the package moves to it | **MAJOR** | 3.4.1 → 4.0.0 |
| We removed or changed something in our own API | **MAJOR** | 3.4.1 → 4.0.0 |
| Meta added something to the WhatsApp Cloud API and we support it: a message type, a field, a webhook, an error code | **MINOR** | 3.4.1 → 3.5.0 |
| We added a feature of our own | **MINOR** | 3.4.1 → 3.5.0 |
| Bug fix, corrected type, documentation | **PATCH** | 3.4.1 → 3.4.2 |
| Meta changed something in every version at once and we had to adapt | **PATCH** if your code keeps working, **MAJOR** if you have to change it | 3.4.1 → 3.4.2 |

Two things worth knowing about Meta:

- It releases a Graph API version every three to five months (v24.0 in October 2025, v25.0 in February 2026, v26.0 in
  July 2026, v27.0 in November 2026) and keeps each one for about two years. There is no rush to move, but skipping
  versions for too long makes the jump harder.
- Most WhatsApp changes don't wait for a Graph API version: they appear in the
  [WhatsApp changelog](https://developers.facebook.com/documentation/business-messaging/whatsapp/changelog) at any time.
  Those are the ones that become minors.

When a breaking change of our own can wait, it ships together with the next Graph API major, so you upgrade once.

## Trying a newer Graph API version early

You don't have to wait for a release to test a version Meta just published:

```ts
const client = new Client({ phoneId, accessToken, apiVersion: "v28.0" });
```

This only changes the URL. Types and validations still match the version in the table above.

## Checklist: Meta released a new Graph API version

1. Read the [Graph API changelog](https://developers.facebook.com/docs/graph-api/changelog/) and the
   [WhatsApp changelog](https://developers.facebook.com/documentation/business-messaging/whatsapp/changelog), and look
   for anything that touches the endpoints the package uses.
2. Update `GRAPH_API_VERSION` in `src/version.ts`.
3. Bump the major in `package.json`.
4. Add a row to the table above, and fill in the retirement date of the previous version once Meta announces it.
5. Add the release to `CHANGELOG.md`, listing what changed on Meta's side.
6. Run `pnpm run lint && pnpm run build && pnpm test`.

`tests/version.test.ts` fails when the version in the code, the major in `package.json` and the table don't agree, so a
release can't change the Graph API version without a new major.

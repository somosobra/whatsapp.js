import { describe, it, expect, jest } from '@jest/globals';
import { EventEmitter } from 'events';
import { WebhookHandler, EventType } from '../../src/client/webhook/handlers/WebhookHandler';
import { IncomingMessage } from '../../src/models/IncomingMessage';

/**
 * Tests for users identified by a business-scoped user ID (BSUID). Meta omits `from`, `wa_id` and
 * `recipient_id` when a user adopted a username and their phone number isn't available.
 */

const PHONE = '15551234567';
const BSUID = 'US.13491208655302741918';
const GROUP_ID = 'Y2FwaV9ncm91cDoxNzA1NTU1MDEzOToxMjAzNjM0MDQ2OTQyMzM4MjAZD';

class FakeRequest extends EventEmitter {
  method = 'POST';
  headers = {};
}

/** Fires a webhook on the `messages` field and returns the data of the given event */
async function receive(eventType: EventType, value: unknown): Promise<any> {
  const handler = new WebhookHandler({} as any, 'token');
  const listener = jest.fn();
  handler.on(eventType, listener);

  const req = new FakeRequest();
  const promise = handler.handleRequest(req as any, { writeHead() {}, end() {} } as any);
  const payload = { object: 'whatsapp_business_account', entry: [{ changes: [{ field: 'messages', value }] }] };
  req.emit('data', Buffer.from(JSON.stringify(payload)));
  req.emit('end');
  await promise;

  expect(listener).toHaveBeenCalledTimes(1);
  return listener.mock.calls[0][0];
}

const text = { id: 'wamid.1', timestamp: '1', type: 'text', text: { body: 'hi' } };

describe('WebhookHandler - user identifiers', () => {
  it('exposes the BSUID and profile when there is no phone number', async () => {
    const event = await receive(EventType.MESSAGE_RECEIVED, {
      contacts: [{ profile: { name: 'Ana', username: 'ana' }, user_id: BSUID }],
      messages: [{ ...text, from_user_id: BSUID }],
    });

    expect(event.from).toBeUndefined();
    expect(event).toMatchObject({ from_user_id: BSUID, profile: { name: 'Ana', username: 'ana' }, text: 'hi' });
  });

  it('exposes them on interactions too', async () => {
    const event = await receive(EventType.INTERACTION_CREATE, {
      contacts: [{ profile: { name: 'Ana' }, wa_id: PHONE }],
      messages: [{ id: 'wamid.1', from: PHONE, from_user_id: BSUID, type: 'interactive', interactive: { type: 'button_reply' } }],
    });

    expect(event).toMatchObject({ from: PHONE, from_user_id: BSUID, profile: { name: 'Ana' }, type: 'button_reply' });
  });

  it('does not attach the profile of another contact', async () => {
    const event = await receive(EventType.MESSAGE_RECEIVED, {
      contacts: [{ profile: { name: 'Someone else' }, wa_id: '999' }],
      messages: [{ ...text, from: PHONE }],
    });

    expect(event).not.toHaveProperty('profile');
  });

  it.each([
    ['sent', EventType.MESSAGE_SENT],
    ['delivered', EventType.MESSAGE_DELIVERED],
    ['read', EventType.MESSAGE_READ],
    ['failed', EventType.MESSAGE_FAILED],
  ])('exposes the recipient BSUID on "%s" statuses', async (status, eventType) => {
    const event = await receive(eventType, { statuses: [{ id: 'wamid.1', status, recipient_user_id: BSUID }] });
    expect(event).toMatchObject({ id: 'wamid.1', recipient_user_id: BSUID });
  });

  it.each([
    ['added', { message_id: 'wamid.0', emoji: '👍' }],
    ['removed', { message_id: 'wamid.0' }],
  ])('emits message.reaction when a reaction is %s', async (_, reaction) => {
    const event = await receive(EventType.MESSAGE_REACTION, {
      messages: [{ id: 'wamid.1', from: PHONE, from_user_id: BSUID, timestamp: '1', type: 'reaction', reaction }],
    });

    expect(event).toEqual({ ...reaction, from: PHONE, from_user_id: BSUID, timestamp: '1' });
  });

  it('exposes system messages, used to report BSUID changes', async () => {
    const system = { type: 'user_changed_user_id', user_id: 'US.2', previous_user_id: 'US.1' };
    const event = await receive(EventType.MESSAGE_RECEIVED, { messages: [{ id: 'wamid.1', type: 'system', system }] });
    expect(event.system).toEqual(system);
  });

  it('exposes the details of unsupported messages', async () => {
    const details = { unsupported: { type: 'poll' }, errors: [{ code: 131051 }] };
    const event = await receive(EventType.MESSAGE_RECEIVED, { messages: [{ id: 'wamid.1', type: 'unsupported', ...details }] });
    expect(event).toMatchObject(details);
  });
});

describe('IncomingMessage - reply target', () => {
  const targets: Array<[string, object, object]> = [
    ['the phone number', { from: PHONE, from_user_id: BSUID }, { to: PHONE }],
    ['the BSUID when there is no phone number', { from_user_id: BSUID }, { recipient: BSUID }],
    ['the group', { from: PHONE, group_id: GROUP_ID }, { to: GROUP_ID, recipient_type: 'group' }],
  ];

  it.each(targets)('replies and reacts to %s', async (_, data, target) => {
    const send = jest.fn<(payload: any) => Promise<any>>().mockResolvedValue({});
    const message = new IncomingMessage({ ...text, ...data }, { message: { send } } as any);
    const payload = { to: 'ignored', content: 'ok' };

    await message.reply(payload);
    await message.react('👍');

    expect(send).toHaveBeenNthCalledWith(1, { content: 'ok', context: { message_id: 'wamid.1' }, ...target });
    expect(send).toHaveBeenNthCalledWith(2, { reaction: { message_id: 'wamid.1', emoji: '👍' }, ...target });
    expect(payload).toEqual({ to: 'ignored', content: 'ok' });
  });
});

import { describe, it, expect, jest, beforeEach } from '@jest/globals';
import { Message } from '../../src/client/actions/Message';
import type { InteractiveData, MessagePayload } from '../../src/types';

/**
 * Tests for the request body Message.send() actually produces, against the shapes documented at
 * https://developers.facebook.com/documentation/business-messaging/whatsapp/messages/send-messages
 */

const PHONE = '15551234567';
const BSUID = 'US.13491208655302741918';
const GROUP_ID = 'Y2FwaV9ncm91cDoxNzA1NTU1MDEzOToxMjAzNjM0MDQ2OTQyMzM4MjAZD';

describe('Message.send', () => {
  let makeApiRequest: jest.Mock<(endpoint: string, method: string, data?: any) => Promise<any>>;
  let message: Message;

  const send = async (payload: MessagePayload) => {
    await message.send(payload);
    return makeApiRequest.mock.calls[0][2];
  };

  beforeEach(() => {
    makeApiRequest = jest.fn<(endpoint: string, method: string, data?: any) => Promise<any>>().mockResolvedValue({});
    message = new Message({ makeApiRequest } as any);
  });

  describe('recipient', () => {
    it('sends phone numbers in "to", with a plus sign and no other formatting', async () => {
      const body = await send({ to: '+1 (555) 123-4567', content: 'hi' });

      expect(body).toEqual({
        messaging_product: 'whatsapp',
        recipient_type: 'individual',
        to: `+${PHONE}`,
        type: 'text',
        text: { body: 'hi' },
      });
    });

    it.each([
      '5491155551234',
      '+5491155551234',
      '+54 9 11 5555-1234',
      '+54 (9) 11 5555 1234',
      '54-9-11-5555-1234',
      '541155551234',
      '+54 11 5555-1234',
    ])('sends the Argentine mobile number %s without the 9', async (to) => {
      const body = await send({ to, content: 'hi' });

      expect(body.to).toBe('+541155551234');
    });

    it.each([
      ['+1 549 555 1234', '+15495551234'],
      ['+55 (49) 91234-5678', '+5549912345678'],
    ])('only removes the 9 after the Argentine country code: %s', async (to, expected) => {
      const body = await send({ to, content: 'hi' });

      expect(body.to).toBe(expected);
    });

    it('sends group IDs untouched', async () => {
      const body = await send({ to: GROUP_ID, recipient_type: 'group', content: 'hi' });

      expect(body.to).toBe(GROUP_ID);
      expect(body.recipient_type).toBe('group');
    });

    it('sends BSUIDs in "recipient" and omits "to"', async () => {
      const body = await send({ recipient: BSUID, content: 'hi' });

      expect(body.recipient).toBe(BSUID);
      expect(body).not.toHaveProperty('to');
    });

    it.each([BSUID, 'US.ENT.11815799212886844830'])('moves the BSUID %s from "to" to "recipient"', async (id) => {
      const body = await send({ to: id, content: 'hi' });

      expect(body.recipient).toBe(id);
      expect(body).not.toHaveProperty('to');
    });

    it('prefers the phone number when both are given', async () => {
      const body = await send({ to: PHONE, recipient: BSUID, content: 'hi' });

      expect(body.to).toBe(`+${PHONE}`);
      expect(body).not.toHaveProperty('recipient');
    });

    it('does not modify the payload it receives', async () => {
      const payload = { to: '+1 555 123 4567', content: 'hi' };
      await send(payload);

      expect(payload).toEqual({ to: '+1 555 123 4567', content: 'hi' });
    });

    it('rejects a phone number without digits', async () => {
      await expect(message.send({ to: 'abc', content: 'hi' })).rejects.toThrow('Invalid phone number: "abc"');
      expect(makeApiRequest).not.toHaveBeenCalled();
    });

    it('rejects a message without recipient', async () => {
      await expect(message.send({ content: 'hi' })).rejects.toThrow(/recipient is required/);
      expect(makeApiRequest).not.toHaveBeenCalled();
    });
  });

  describe('address messages', () => {
    it('are interactive messages', async () => {
      const values = { name: 'John Doe', house_number: '12', city: 'Mumbai' };
      const saved_addresses = [{ id: 'addr_1', value: { name: 'Home' } }];
      const body = await send({
        to: PHONE,
        addressMessage: { body: 'Where to?', country: 'IN', values, saved_addresses },
      });

      expect(body.type).toBe('interactive');
      expect(body.interactive).toEqual({
        type: 'address_message',
        body: { text: 'Where to?' },
        action: { name: 'address_message', parameters: { country: 'IN', values, saved_addresses } },
      });
    });

    it.each([
      [{ body: '', country: 'IN' }, /Body text is required/],
      [{ body: 'Where to?', country: '' }, /Country is required/],
    ])('reject %j', async (addressMessage, error) => {
      await expect(message.send({ to: PHONE, addressMessage })).rejects.toThrow(error);
    });
  });

  describe('voice messages', () => {
    it('set the voice flag', async () => {
      const body = await send({ to: PHONE, files: [{ type: 'audio', id: 'media_1', voice: true }] });
      expect(body.audio).toEqual({ id: 'media_1', voice: true });
    });

    it('are opt-in', async () => {
      const body = await send({ to: PHONE, files: [{ type: 'audio', id: 'media_1' }] });
      expect(body.audio).toEqual({ id: 'media_1' });
    });
  });

  describe('product messages', () => {
    const product = { catalog_id: 'cat', product_retailer_id: 'sku' };

    it('omit the body when there is none', async () => {
      const body = await send({ to: PHONE, product });
      expect(body.interactive).toEqual({ type: 'product', action: product });
    });

    it('include the body and footer when given', async () => {
      const body = await send({ to: PHONE, product: { ...product, body: 'Look', footer: 'Sale' } });
      expect(body.interactive).toEqual({
        type: 'product',
        body: { text: 'Look' },
        footer: { text: 'Sale' },
        action: product,
      });
    });
  });

  describe('interactive types', () => {
    const productCard = (card_index: number) => ({
      card_index,
      type: 'product' as const,
      action: { product_retailer_id: `sku_${card_index}`, catalog_id: 'cat' },
    });

    const cases: InteractiveData[] = [
      { type: 'carousel', body: { text: 'Pick one' }, action: { cards: [productCard(0), productCard(1)] } },
      {
        type: 'catalog_message',
        body: { text: 'Our catalog' },
        action: { name: 'catalog_message', parameters: { thumbnail_product_retailer_id: 'sku' } },
      },
      {
        type: 'voice_call',
        body: { text: 'Call us' },
        action: { name: 'voice_call', parameters: { display_text: 'Call', ttl_minutes: 100, payload: 'x' } },
      },
      { type: 'call_permission_request', action: { name: 'call_permission_request' } },
      { type: 'request_contact_info', body: { text: 'Your number?' }, action: { name: 'request_contact_info' } },
    ];

    it.each(cases.map((interactive) => [interactive.type, interactive] as const))('sends %s', async (_, interactive) => {
      const body = await send({ to: PHONE, interactive });

      expect(body.type).toBe('interactive');
      expect(body.interactive).toEqual(interactive);
    });

    it.each([1, 11])('rejects a carousel with %i card(s)', async (count) => {
      const cards = Array.from({ length: count }, (_, index) => productCard(index));
      await expect(
        message.send({ to: PHONE, interactive: { type: 'carousel', body: { text: 'x' }, action: { cards } } }),
      ).rejects.toThrow(/between 2 and 10 cards/);
    });

    it('still requires a body for the other types', async () => {
      await expect(
        message.send({ to: PHONE, interactive: { type: 'voice_call', action: { name: 'voice_call' } } }),
      ).rejects.toThrow(/Body text is required/);
    });
  });
});

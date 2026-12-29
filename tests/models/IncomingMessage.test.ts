import { describe, it, expect, jest, beforeEach } from '@jest/globals';
import { Message } from '../../src/client/actions/Message';
import { IncomingMessage } from '../../src/models/IncomingMessage';

/**
 * Tests for IncomingMessage.react(), down to the request body it produces.
 */

describe('IncomingMessage.react', () => {
  let makeApiRequest: jest.Mock<(endpoint: string, method: string, data?: any) => Promise<any>>;
  let message: IncomingMessage;

  beforeEach(() => {
    makeApiRequest = jest.fn<(endpoint: string, method: string, data?: any) => Promise<any>>().mockResolvedValue({});
    const client = { message: new Message({ makeApiRequest } as any) };
    message = new IncomingMessage({ id: 'wamid.1', from: '15551234567' }, client as any);
  });

  it.each([
    ['a basic emoji', '👍'],
    ['a single code unit', '⭐'],
    ['a variation selector', '❤️'],
    ['a skin tone', '👍🏽'],
    ['a family joined with ZWJ', '👨‍👩‍👧'],
    ['a profession with skin tone', '👩🏽‍💻'],
    ['a country flag', '🇦🇷'],
    ['a subdivision flag', '🏴󠁧󠁢󠁥󠁮󠁧󠁿'],
    ['a keycap', '1️⃣'],
  ])('accepts %s', async (_, emoji) => {
    await message.react(emoji);

    expect(makeApiRequest).toHaveBeenCalledTimes(1);
    expect(makeApiRequest.mock.calls[0][2]).toMatchObject({
      type: 'reaction',
      reaction: { message_id: 'wamid.1', emoji },
    });
  });

  it.each([
    ['two basic emojis', '👍👍'],
    ['two single code unit emojis', '⭐⚡'],
    ['two emojis with skin tone', '👍🏽👍🏽'],
    ['two flags', '🇦🇷🇧🇷'],
    ['an emoji followed by text', '👍a'],
  ])('rejects %s', async (_, emoji) => {
    await expect(message.react(emoji)).rejects.toThrow('Cannot react with more than one emoji');
    expect(makeApiRequest).not.toHaveBeenCalled();
  });

  it('rejects an empty string', async () => {
    await expect(message.react('')).rejects.toThrow('Emoji is required');
    expect(makeApiRequest).not.toHaveBeenCalled();
  });
});

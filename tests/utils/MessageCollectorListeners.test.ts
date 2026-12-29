import { it, expect } from '@jest/globals';
import { Client } from '../../src';

it('message collectors remove their listeners when they end', () => {
  global.fetch = (async () => ({ ok: true, json: async () => ({}) })) as any;
  const client = new Client({ phoneId: '1', accessToken: 'token', webhook: { verifyToken: 'v', autoStart: false } });
  const listeners = () => client.getWebhookHandler()!.listenerCount('message.received');
  const before = listeners();

  client.createMessageCollector().stop();

  expect(listeners()).toBe(before);
});

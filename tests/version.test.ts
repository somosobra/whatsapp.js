import { describe, it, expect } from '@jest/globals';
import { readFileSync } from 'fs';
import { join } from 'path';
import { Client, GRAPH_API_VERSION } from '../src';

/** Enforces the rule in VERSIONING.md: each major version targets exactly one Graph API version. */

const read = (file: string) => readFileSync(join(__dirname, '..', file), 'utf-8');
const { version } = JSON.parse(read('package.json'));

describe('versioning', () => {
  it('maps the current major to GRAPH_API_VERSION in VERSIONING.md', () => {
    const rows = [...read('VERSIONING.md').matchAll(/^\| (\d+)\.x\s+\| (v\d+\.\d+)\s+\|/gm)];
    const targets = rows.filter(([, major]) => major === version.split('.')[0]).map(([, , target]) => target);

    expect(targets).toEqual([GRAPH_API_VERSION]);
  });

  it('has an entry for the current version in CHANGELOG.md', () => {
    expect(read('CHANGELOG.md')).toContain(`## [${version}]`);
  });
});

describe('Client apiVersion', () => {
  const create = (apiVersion?: string) => {
    global.fetch = (async () => ({ ok: true, json: async () => ({}) })) as any;
    return new Client({ phoneId: '1', accessToken: 'token', apiVersion });
  };

  it('defaults to GRAPH_API_VERSION', () => {
    expect(create().getApiService().getVersion()).toBe(GRAPH_API_VERSION);
  });

  it('can be overridden', () => {
    expect(create('v99.0').getApiService().getVersion()).toBe('v99.0');
  });

  it.each(['27.0', 'v27', 'latest'])('rejects "%s"', (apiVersion) => {
    expect(() => create(apiVersion)).toThrow(/API version/);
  });
});

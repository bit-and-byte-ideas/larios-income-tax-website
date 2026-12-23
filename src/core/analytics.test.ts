import { describe, expect, it } from 'vitest';
import indexHtml from '../../index.html?raw';
import { cspSources } from '../test/csp';

/** The Cloudflare Web Analytics snippet lives in index.html, so every page loads it. */
const beacon = new DOMParser()
  .parseFromString(indexHtml, 'text/html')
  .querySelector<HTMLScriptElement>('script[data-cf-beacon]');

describe('Cloudflare Web Analytics', () => {
  it('has a valid site token', () => {
    const config = JSON.parse(beacon?.dataset.cfBeacon ?? '{}') as { token?: string };
    expect(config.token).toMatch(/^[0-9a-f]{32}$/);
  });

  it('is allowed by the CSP: the script and the origin it reports to', () => {
    expect(cspSources('script-src')).toContain(beacon?.getAttribute('src'));
    expect(cspSources('connect-src')).toContain('https://cloudflareinsights.com');
  });
});

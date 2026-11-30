import { describe, expect, it } from 'vitest';

import { canonicalRedirectLocation } from '@/lib/canonical-redirect';

const canonical = 'https://silesiaautoskup.pl';

describe('canonical redirects', () => {
  it('redirects the HTTP origin to HTTPS', () => {
    expect(
      canonicalRedirectLocation(
        'http://silesiaautoskup.pl/oferta?utm_source=test',
        canonical,
      ),
    ).toBe('https://silesiaautoskup.pl/oferta?utm_source=test');
  });

  it('uses the trusted Cloudflare visitor scheme when the request URL is normalized', () => {
    expect(
      canonicalRedirectLocation(
        'https://silesiaautoskup.pl/oferta?utm_source=test',
        canonical,
        '{"scheme":"http"}',
      ),
    ).toBe('https://silesiaautoskup.pl/oferta?utm_source=test');
  });

  it('redirects the www hostname to the canonical hostname', () => {
    expect(
      canonicalRedirectLocation(
        'https://www.silesiaautoskup.pl/admin/login',
        canonical,
      ),
    ).toBe('https://silesiaautoskup.pl/admin/login');
  });

  it('does not redirect the canonical origin', () => {
    expect(
      canonicalRedirectLocation('https://silesiaautoskup.pl/', canonical),
    ).toBeNull();
  });

  it('does not redirect preview or unrelated hostnames', () => {
    expect(
      canonicalRedirectLocation(
        'https://silesia-auto-skup.blossom-share.workers.dev/',
        canonical,
      ),
    ).toBeNull();
    expect(
      canonicalRedirectLocation(
        'https://silesiaautoskup.pl.evil.example/',
        canonical,
      ),
    ).toBeNull();
  });
});

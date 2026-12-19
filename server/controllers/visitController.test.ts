import test from 'node:test';
import assert from 'node:assert/strict';
import type { Request, Response } from 'express';
import { isLikelyBot, recordVisit } from './visitController.ts';
import { SlidingWindowRateLimiter } from '../utils/rateLimiter.ts';

function createMockResponse() {
  let statusCode = 200;
  let jsonBody: unknown = null;

  const res = {
    status(code: number) {
      statusCode = code;
      return this;
    },
    json(body: unknown) {
      jsonBody = body;
      return this;
    },
  } as unknown as Response;

  return {
    res,
    getStatus: () => statusCode,
    getBody: () => jsonBody as Record<string, unknown>,
  };
}

test('isLikelyBot identifies crawlers, empty UAs, and allows standard browsers', () => {
  assert.equal(isLikelyBot(''), true);
  assert.equal(isLikelyBot('Googlebot/2.1 (+http://www.google.com/bot.html)'), true);
  assert.equal(isLikelyBot('curl/8.4.0'), true);
  assert.equal(
    isLikelyBot('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130.0.0.0'),
    false
  );
});

test('recordVisit filters bots and enforces 60-minute cooldown per IP', async () => {
  const prevKey = process.env.RESEND_API_KEY;
  delete process.env.RESEND_API_KEY;

  try {
    const limiter = new SlidingWindowRateLimiter(1, 60 * 60 * 1000);

    // 1. Bot request should be filtered
    const botRes = createMockResponse();
    await recordVisit(
      {
        headers: { 'user-agent': 'Googlebot/2.1' },
        ip: '203.0.113.10',
        socket: {},
        body: { path: '/' },
      } as unknown as Request,
      botRes.res,
      () => {},
      limiter
    );
    assert.equal(botRes.getStatus(), 200);
    assert.equal(botRes.getBody().reason, 'bot_filtered');

    // 2. First real visitor request should be recorded
    const firstRes = createMockResponse();
    await recordVisit(
      {
        headers: { 'user-agent': 'Mozilla/5.0 Chrome/130.0.0.0' },
        ip: '203.0.113.10',
        socket: {},
        body: { path: '/', referrer: 'https://linkedin.com', screen: '1920x1080' },
      } as unknown as Request,
      firstRes.res,
      () => {},
      limiter
    );
    assert.equal(firstRes.getStatus(), 201);
    assert.equal(firstRes.getBody().recorded, true);

    // 3. Second request from same IP within 60 minutes should hit cooldown
    const secondRes = createMockResponse();
    await recordVisit(
      {
        headers: { 'user-agent': 'Mozilla/5.0 Chrome/130.0.0.0' },
        ip: '203.0.113.10',
        socket: {},
        body: { path: '/' },
      } as unknown as Request,
      secondRes.res,
      () => {},
      limiter
    );
    assert.equal(secondRes.getStatus(), 200);
    assert.equal(secondRes.getBody().reason, 'cooldown');
  } finally {
    if (prevKey !== undefined) {
      process.env.RESEND_API_KEY = prevKey;
    }
  }
});

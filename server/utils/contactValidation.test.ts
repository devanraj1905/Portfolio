import test from 'node:test';
import assert from 'node:assert/strict';
import { validateContactPayload } from './contactValidation';
import { SlidingWindowRateLimiter } from './rateLimiter';

test('validateContactPayload accepts valid trimmed contact payload', () => {
  const result = validateContactPayload({
    name: '  Anita   Sharma ',
    email: 'ANITA@EXAMPLE.COM ',
    subject: ' Full-Stack Role Inquiry ',
    message: 'Hello Devarajan, we would like to discuss an engineering opportunity.',
  });

  assert.equal(result.valid, true);
  assert.deepEqual(result.data, {
    name: 'Anita Sharma',
    email: 'anita@example.com',
    subject: 'Full-Stack Role Inquiry',
    message: 'Hello Devarajan, we would like to discuss an engineering opportunity.',
  });
});

test('validateContactPayload rejects missing or short fields and bad email', () => {
  const result = validateContactPayload({
    name: 'A',
    email: 'not-an-email',
    subject: 'Hi',
    message: 'Too short',
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.email);
  assert.ok(result.errors.message);
  assert.equal(result.errors.subject, undefined);
});

test('validateContactPayload blocks NoSQL operator keys and non-string values', () => {
  const operatorPayload = validateContactPayload({
    name: 'Test User',
    email: 'test@example.com',
    subject: 'Hello',
    message: 'Valid message body here.',
    $gt: '',
  });
  assert.equal(operatorPayload.valid, false);

  const objectFieldPayload = validateContactPayload({
    name: { $ne: null },
    email: 'test@example.com',
    subject: 'Hello',
    message: 'Valid message body here.',
  });
  assert.equal(objectFieldPayload.valid, false);
  assert.ok(objectFieldPayload.errors.name);
});

test('SlidingWindowRateLimiter enforces request limit and resets after window', () => {
  const limiter = new SlidingWindowRateLimiter(2, 1000);
  const first = limiter.check('client-1', 1000);
  const second = limiter.check('client-1', 1200);
  const third = limiter.check('client-1', 1500);
  const afterWindow = limiter.check('client-1', 2100);

  assert.equal(first.allowed, true);
  assert.equal(first.remaining, 1);
  assert.equal(second.allowed, true);
  assert.equal(second.remaining, 0);
  assert.equal(third.allowed, false);
  assert.ok(third.retryAfterSeconds >= 1);
  assert.equal(afterWindow.allowed, true);
});

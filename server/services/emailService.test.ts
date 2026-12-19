import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildResendPayload,
  buildVisitorResendPayload,
  escapeHtml,
  sanitizeHeaderLine,
  sendContactNotification,
  sendVisitorNotification,
} from './emailService.ts';

test('escapeHtml escapes HTML special characters', () => {
  assert.equal(
    escapeHtml('<script>alert("xss")</script> & \'test\''),
    '&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt; &amp; &#39;test&#39;'
  );
});

test('sanitizeHeaderLine strips CR/LF characters', () => {
  assert.equal(sanitizeHeaderLine("Hello\r\nBcc: evil@example.com"), 'Hello Bcc: evil@example.com');
});

test('buildResendPayload escapes HTML content and preserves reply_to', () => {
  const payload = buildResendPayload({
    name: 'Ada <Admin>',
    email: 'ada@example.com',
    subject: 'Role\nInquiry',
    message: 'Line 1\n<b>Bold</b>',
  });

  assert.equal(payload.from, 'Portfolio Contact <onboarding@resend.dev>');
  assert.deepEqual(payload.to, ['devanraj167@gmail.com']);
  assert.equal(payload.reply_to, 'ada@example.com');
  assert.equal(payload.subject, '[Portfolio Contact] Role Inquiry');
  assert.match(payload.html, /&lt;Admin&gt;/);
  assert.match(payload.html, /Line 1<br \/>&lt;b&gt;Bold&lt;\/b&gt;/);
});

test('sendContactNotification skips cleanly when RESEND_API_KEY is unset', async () => {
  const prev = process.env.RESEND_API_KEY;
  delete process.env.RESEND_API_KEY;

  try {
    const result = await sendContactNotification({
      name: 'Ada Lovelace',
      email: 'ada@example.com',
      subject: 'Hello',
      message: 'Testing without Resend API key configured.',
    });
    assert.deepEqual(result, {
      sent: false,
      skipped: true,
      reason: 'RESEND_API_KEY not configured',
    });
  } finally {
    if (prev !== undefined) {
      process.env.RESEND_API_KEY = prev;
    }
  }
});

test('sendContactNotification posts to Resend API when configured', async () => {
  const prevKey = process.env.RESEND_API_KEY;
  process.env.RESEND_API_KEY = 're_test_dummy_key';

  let calledUrl = '';
  let authHeader = '';

  const mockFetch = (async (input: string | URL | Request, init?: RequestInit) => {
    calledUrl = String(input);
    const headers = init?.headers as Record<string, string>;
    authHeader = headers?.Authorization ?? '';
    return new Response(JSON.stringify({ id: 'email_123' }), { status: 200 });
  }) as typeof fetch;

  try {
    const result = await sendContactNotification(
      {
        name: 'Ada Lovelace',
        email: 'ada@example.com',
        subject: 'Frontend Role',
        message: 'Would love to connect about an opportunity.',
      },
      mockFetch
    );

    assert.deepEqual(result, { sent: true });
    assert.equal(calledUrl, 'https://api.resend.com/emails');
    assert.equal(authHeader, 'Bearer re_test_dummy_key');
  } finally {
    if (prevKey === undefined) {
      delete process.env.RESEND_API_KEY;
    } else {
      process.env.RESEND_API_KEY = prevKey;
    }
  }
});

test('buildVisitorResendPayload escapes HTML and formats subject cleanly', () => {
  const payload = buildVisitorResendPayload({
    path: '/projects\r\nBcc: evil@example.com',
    referrer: 'https://linkedin.com/?q=<script>',
    userAgent: 'Mozilla/5.0',
    screen: '1920x1080',
    ipHash: 'abc12345',
    visitedAt: '19 Dec 2026, 12:10:00 pm IST',
  });

  assert.equal(payload.subject, '[Portfolio Visit] New visitor on /projects Bcc: evil@example.com');
  assert.match(payload.html, /&lt;script&gt;/);
  assert.match(payload.html, /1920x1080/);
  assert.match(payload.text, /Visitor ID: abc12345/);
});

test('sendVisitorNotification posts to Resend API when configured', async () => {
  const prevKey = process.env.RESEND_API_KEY;
  process.env.RESEND_API_KEY = 're_test_dummy_key';

  let calledUrl = '';
  const mockFetch = (async (input: string | URL | Request) => {
    calledUrl = String(input);
    return new Response(JSON.stringify({ id: 'email_visit_1' }), { status: 200 });
  }) as typeof fetch;

  try {
    const result = await sendVisitorNotification(
      {
        path: '/',
        referrer: 'Direct',
        userAgent: 'Mozilla/5.0',
        screen: '1440x900',
        ipHash: 'deadbeef',
        visitedAt: '19 Dec 2026, 12:10:00 pm IST',
      },
      mockFetch
    );

    assert.deepEqual(result, { sent: true });
    assert.equal(calledUrl, 'https://api.resend.com/emails');
  } finally {
    if (prevKey === undefined) {
      delete process.env.RESEND_API_KEY;
    } else {
      process.env.RESEND_API_KEY = prevKey;
    }
  }
});

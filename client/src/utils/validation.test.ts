import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveProjectUrl, validateContactForm } from './validation';

test('validateContactForm returns empty errors for valid form inputs', () => {
  const errors = validateContactForm({
    name: 'Karthik Rajan',
    email: 'karthik@company.in',
    subject: 'Interview Invitation',
    message: 'Hi Devarajan, are you available for a technical screen this week?',
  });

  assert.deepEqual(errors, {});
});

test('validateContactForm flags empty and malformed fields', () => {
  const errors = validateContactForm({
    name: ' ',
    email: 'invalid@',
    subject: 'A',
    message: 'Short',
  });

  assert.equal(errors.name, 'Name is required.');
  assert.equal(errors.email, 'Please enter a valid email address.');
  assert.equal(errors.subject, 'Subject must be at least 2 characters.');
  assert.equal(errors.message, 'Message must be at least 10 characters.');
});

test('resolveProjectUrl falls back cleanly when project URL is blank', () => {
  const fallback = 'https://github.com/devanraj1905';
  assert.equal(resolveProjectUrl('', fallback), fallback);
  assert.equal(resolveProjectUrl(undefined, fallback), fallback);
  assert.equal(resolveProjectUrl('https://buyit.example.com', fallback), 'https://buyit.example.com');
});

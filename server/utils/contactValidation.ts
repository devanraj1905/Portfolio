export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ValidationResult {
  valid: boolean;
  data?: ContactPayload;
  errors: Partial<Record<keyof ContactPayload, string>>;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function sanitizeText(value: unknown): string {
  if (typeof value !== 'string') {
    return '';
  }
  // Strip null bytes and ASCII control chars (except newlines/tabs in messages)
  return value
    .replace(/\u0000/g, '')
    .replace(/[\u0001-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim();
}

function hasUnsafeKeys(record: Record<string, unknown>): boolean {
  return Object.keys(record).some((key) => key.startsWith('$') || key.includes('.'));
}

export function validateContactPayload(rawBody: unknown): ValidationResult {
  if (!rawBody || typeof rawBody !== 'object' || Array.isArray(rawBody)) {
    return {
      valid: false,
      errors: { message: 'Invalid request payload.' },
    };
  }

  const body = rawBody as Record<string, unknown>;
  if (hasUnsafeKeys(body)) {
    return {
      valid: false,
      errors: { message: 'Unexpected field names in request payload.' },
    };
  }

  const errors: Partial<Record<keyof ContactPayload, string>> = {};

  if (typeof body.name !== 'string') {
    errors.name = 'Name must be a text string.';
  }
  if (typeof body.email !== 'string') {
    errors.email = 'Email must be a text string.';
  }
  if (typeof body.subject !== 'string') {
    errors.subject = 'Subject must be a text string.';
  }
  if (typeof body.message !== 'string') {
    errors.message = 'Message must be a text string.';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  const name = sanitizeText(body.name).replace(/\s+/g, ' ');
  const email = sanitizeText(body.email).toLowerCase();
  const subject = sanitizeText(body.subject).replace(/\s+/g, ' ');
  const message = sanitizeText(body.message);

  if (name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  } else if (name.length > 100) {
    errors.name = 'Name must be 100 characters or fewer.';
  }

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (subject.length < 2) {
    errors.subject = 'Please enter a subject (at least 2 characters).';
  } else if (subject.length > 150) {
    errors.subject = 'Subject must be 150 characters or fewer.';
  }

  if (message.length < 10) {
    errors.message = 'Please enter a message of at least 10 characters.';
  } else if (message.length > 2000) {
    errors.message = 'Message must be 2000 characters or fewer.';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    data: { name, email, subject, message },
    errors: {},
  };
}

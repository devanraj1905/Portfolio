import type { ContactFormErrors, ContactFormValues } from '../utils/validation';

export interface ContactSubmitResponse {
  success: boolean;
  message: string;
  id?: string;
  errors?: ContactFormErrors;
}

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');

export async function submitContactMessage(
  payload: ContactFormValues
): Promise<ContactSubmitResponse> {
  const response = await fetch(`${API_BASE_URL}/api/contact`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  let data: ContactSubmitResponse | null = null;
  try {
    data = (await response.json()) as ContactSubmitResponse;
  } catch {
    data = null;
  }

  if (!response.ok) {
    return {
      success: false,
      message:
        data?.message ||
        (response.status === 429
          ? 'Too many requests. Please wait a few minutes before sending another message.'
          : 'Unable to send your message right now. Please try again or email directly.'),
      errors: data?.errors,
    };
  }

  return {
    success: true,
    message: data?.message || 'Thank you for reaching out. Your message has been received.',
    id: data?.id,
  };
}

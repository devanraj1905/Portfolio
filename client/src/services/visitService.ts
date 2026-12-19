const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');
const VISIT_SESSION_KEY = 'portfolio_visit_notified';

export async function notifyPortfolioVisit(): Promise<void> {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    if (window.sessionStorage.getItem(VISIT_SESSION_KEY) === '1') {
      return;
    }

    window.sessionStorage.setItem(VISIT_SESSION_KEY, '1');

    const payload = {
      path: window.location.pathname || '/',
      referrer: document.referrer || 'Direct',
      screen: `${window.screen.width}x${window.screen.height}`,
    };

    await fetch(`${API_BASE_URL}/api/visit`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
      keepalive: true,
    });
  } catch {
    // Visit tracking should never disrupt the portfolio experience.
  }
}

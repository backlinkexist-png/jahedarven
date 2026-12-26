import { useEffect, useState } from 'react';

declare global {
  interface Window {
    analyticsAllowed?: boolean;
    enableGoogleTags?: () => void;
    revokeGoogleConsent?: () => void;
  }
}

const CONSENT_KEY = 'jahedarven-analytics-consent';

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const storedChoice = window.localStorage.getItem(CONSENT_KEY);
      setVisible(storedChoice !== 'accepted' && storedChoice !== 'rejected');
    } catch {
      setVisible(true);
    }

    const openPreferences = () => setVisible(true);
    window.addEventListener('open-cookie-preferences', openPreferences);
    return () => window.removeEventListener('open-cookie-preferences', openPreferences);
  }, []);

  const choose = (choice: 'accepted' | 'rejected') => {
    const wasAllowed = window.analyticsAllowed === true;
    try {
      window.localStorage.setItem(CONSENT_KEY, choice);
    } catch {
      // Keep the current-page choice even when browser storage is unavailable.
    }

    if (choice === 'accepted') {
      window.enableGoogleTags?.();
    } else if (wasAllowed) {
      window.revokeGoogleConsent?.();
      window.location.reload();
      return;
    } else {
      window.analyticsAllowed = false;
    }

    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      aria-label="Optional analytics preferences"
      className="fixed inset-x-3 bottom-3 z-[100] mx-auto max-w-3xl rounded-lg border border-[#052A44]/20 bg-white p-5 text-[#052A44] shadow-2xl sm:inset-x-6 sm:bottom-6"
    >
      <p className="font-heading text-base font-bold">Choose optional analytics</p>
      <p className="mt-1.5 text-sm leading-relaxed text-[#052A44]/80">
        Google Analytics and Google Tag Manager stay off unless you accept. Your choice is saved in this browser. Read the{' '}
        <a href="/cookie-policy" className="font-semibold underline">Cookie Policy</a> and{' '}
        <a href="/privacy-policy" className="font-semibold underline">Privacy Policy</a>.
      </p>
      <div className="mt-4 flex flex-wrap justify-end gap-2">
        <button
          type="button"
          onClick={() => choose('rejected')}
          className="min-h-[42px] rounded-md border border-[#052A44]/25 px-4 py-2 text-sm font-semibold hover:bg-[#EAF3F8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17C3C9]"
        >
          Reject optional
        </button>
        <button
          type="button"
          onClick={() => choose('accepted')}
          className="min-h-[42px] rounded-md bg-[#052A44] px-4 py-2 text-sm font-semibold text-white hover:bg-[#16405E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17C3C9]"
        >
          Accept analytics
        </button>
      </div>
    </aside>
  );
}
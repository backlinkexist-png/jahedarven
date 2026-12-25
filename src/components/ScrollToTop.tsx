import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { WHATSAPP_CONTACT, getWhatsAppUrl } from '../config/site';

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 320);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-5 right-5 z-[80] flex flex-col items-center gap-3 sm:bottom-6 sm:right-6">
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={WHATSAPP_CONTACT.displayLabel}
        title={WHATSAPP_CONTACT.displayLabel}
        className="inline-flex h-[52px] w-[52px] items-center justify-center rounded-full ring-2 ring-white/95 shadow-[0_6px_20px_rgba(37,211,102,0.48)] transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 hover:shadow-[0_10px_26px_rgba(37,211,102,0.6)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
      >
        <WhatsAppIcon variant="badge" className="h-full w-full" />
      </a>

      <button
        type="button"
        onClick={handleClick}
        aria-label="Scroll back to top"
        title="Back to top"
        className={`inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#17C3C9]/60 bg-[#052A44] text-[#17C3C9] shadow-lg shadow-[#052A44]/25 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#17C3C9] hover:bg-[#17C3C9] hover:text-[#052A44] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17C3C9] ${
          visible
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : 'translate-y-3 opacity-0 pointer-events-none'
        }`}
      >
        <ArrowUp className="h-5 w-5" aria-hidden="true" />
      </button>
    </div>
  );
}

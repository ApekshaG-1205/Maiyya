import { useEffect } from 'react';
import { X, Check } from 'lucide-react';
import { StoreBadges } from './StoreBadges';

export interface ModalContent {
  id: string;
  eyebrow?: string;
  title: string;
  description: string;
  accentColor?: string;
  bullets?: string[];
  type?: 'download' | 'info' | 'faq';
  faqs?: { q: string; a: string }[];
}

interface InfoModalProps {
  modal: ModalContent | null;
  onClose: () => void;
  onStoreSelect: (store: 'Google Play' | 'App Store') => void;
  storeNotice: string | null;
}

export function InfoModal({ modal, onClose, onStoreSelect, storeNotice }: InfoModalProps) {
  useEffect(() => {
    if (!modal) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [modal, onClose]);

  if (!modal) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#110F16]/45 backdrop-blur-[3px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="maiya-modal-title"
    >
      <div
        className="relative w-full max-w-[540px] max-h-[88vh] overflow-y-auto bg-white rounded-[28px] p-7 sm:p-9 shadow-[0_24px_70px_rgba(46,34,64,0.2)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 w-10 h-10 inline-flex items-center justify-center rounded-full text-[#555060] hover:bg-[#F5F4FD] hover:text-[#2E2240] transition-colors cursor-pointer"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {modal.eyebrow && (
          <p
            className="text-[12.5px] font-semibold uppercase tracking-[0.06em] mb-2.5"
            style={{ color: modal.accentColor ?? '#5379F4' }}
          >
            {modal.eyebrow}
          </p>
        )}

        <h3
          id="maiya-modal-title"
          className="font-serif text-[30px] sm:text-[34px] leading-[1.15] text-[#2E2240] pr-8"
        >
          {modal.title}
        </h3>

        <p className="mt-4 text-[16px] leading-[1.6] text-[#555060]">
          {modal.description}
        </p>

        {modal.bullets && modal.bullets.length > 0 && (
          <ul className="mt-6 space-y-3">
            {modal.bullets.map((item) => (
              <li key={item} className="flex items-start gap-3 text-[15px] leading-[1.5] text-[#3A3545]">
                <span
                  className="mt-0.5 w-5 h-5 rounded-full inline-flex items-center justify-center shrink-0"
                  style={{ backgroundColor: `${modal.accentColor ?? '#F4587F'}1A`, color: modal.accentColor ?? '#F4587F' }}
                >
                  <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        {modal.faqs && modal.faqs.length > 0 && (
          <div className="mt-6 divide-y divide-[#ECEAF3]">
            {modal.faqs.map((faq) => (
              <div key={faq.q} className="py-4 first:pt-1 last:pb-1">
                <h4 className="font-semibold text-[15.5px] text-[#2E2240]">{faq.q}</h4>
                <p className="mt-1.5 text-[14.5px] leading-[1.55] text-[#555060]">{faq.a}</p>
              </div>
            ))}
          </div>
        )}

        <div className="mt-7 pt-5 border-t border-[#F1EFF6]">
          <p className="text-[13.5px] font-medium text-[#2E2240] mb-3.5">
            Get Maiya on your phone
          </p>
          <StoreBadges size="sm" onSelect={onStoreSelect} />
          {storeNotice && (
            <p className="mt-3 text-[13.5px] text-[#3666EE] font-medium">
              {storeNotice}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

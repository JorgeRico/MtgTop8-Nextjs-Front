'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { getFacebookShareUrl, getTwitterShareUrl, getWhatsAppShareUrl } from '@/utils/sharing';
import ContentCopy from '@/components/Icons/ContentCopy';

interface ShareProps {
  url: string;
  title: string;
}

type Feedback = 'copied' | 'failed' | null;

const platforms = [
  { id: 'facebook', label: 'Facebook', icon: 'f', badge: 'bg-[#1877F2] text-white' },
  { id: 'twitter', label: 'Twitter / X', icon: '𝕏', badge: 'bg-on-surface text-surface' },
  { id: 'whatsapp', label: 'WhatsApp', icon: '💬', badge: 'bg-[#25D366] text-white' },
] as const;

export const ShareButton = ({ url, title }: ShareProps) => {
  const t = useTranslations('tournaments.detail');
  const [isOpen, setIsOpen] = useState(false);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const closeOnOutsideClick = (event: MouseEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };

    document.addEventListener('mousedown', closeOnOutsideClick);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('mousedown', closeOnOutsideClick);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, []);

  const getHref = (id: (typeof platforms)[number]['id']) => {
    switch (id) {
      case 'facebook':
        return getFacebookShareUrl({ url, title });
      case 'twitter':
        return getTwitterShareUrl({ url, title });
      case 'whatsapp':
        return getWhatsAppShareUrl({ url, title });
    }
  };

  const copyLink = async () => {
    if (!url) return;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        const input = document.createElement('textarea');
        input.value = url;
        input.setAttribute('readonly', '');
        input.style.position = 'fixed';
        input.style.opacity = '0';
        document.body.appendChild(input);
        input.select();
        const ok = document.execCommand('copy');
        input.remove();
        if (!ok) throw new Error('Copy failed');
      }
      setFeedback('copied');
    } catch {
      setFeedback('failed');
    }
  };

  const disabled = !url;

  return (
    <div ref={menuRef} className="relative inline-block">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-label={t('share')}
        title={t('share')}
        disabled={disabled}
        onClick={() => setIsOpen((open) => !open)}
        className={`flex size-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50 ${
          isOpen
            ? 'border-primary/50 bg-surface-elevated text-primary'
            : 'border-white/10 bg-surface-card text-on-surface hover:border-primary/40 hover:bg-surface-elevated'
        }`}
      >
        <svg
          aria-hidden="true"
          className="size-4 shrink-0"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
          viewBox="0 0 24 24"
        >
          <circle cx="18" cy="5" r="3" />
          <circle cx="6" cy="12" r="3" />
          <circle cx="18" cy="19" r="3" />
          <path d="M8.6 13.5l6.8 4M8.6 10.5l6.8-4" />
        </svg>
      </button>

      {isOpen && (
        <div
          role="menu"
          aria-label={t('share')}
          className="absolute -left-3 top-full z-20 mt-2 w-56 overflow-hidden rounded-xl border border-white/10 bg-surface-card py-1.5 shadow-xl"
        >
          {platforms.map((platform) => (
            <a
              key={platform.id}
              role="menuitem"
              href={getHref(platform.id)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 px-3.5 py-2.5 text-sm font-medium text-on-surface transition-colors duration-150 hover:bg-surface-elevated focus:bg-surface-elevated focus:outline-none"
            >
              <span
                aria-hidden="true"
                className={`flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${platform.badge}`}
              >
                {platform.icon}
              </span>
              <span>{platform.label}</span>
            </a>
          ))}

          <div className="my-1 border-t border-white/5" />

          <button
            type="button"
            role="menuitem"
            onClick={copyLink}
            className="flex w-full items-center gap-3 px-3.5 py-2.5 text-left text-sm font-medium text-on-surface transition-colors duration-150 hover:bg-surface-elevated focus:bg-surface-elevated focus:outline-none"
          >
            <span aria-hidden="true" className="flex size-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-on-surface">
              <ContentCopy className="size-3.5" />
            </span>
            <span className={feedback === 'failed' ? 'text-error' : ''}>
              {feedback === 'copied' ? t('copied') : feedback === 'failed' ? t('share_failed') : t('copy_link')}
            </span>
          </button>
        </div>
      )}
    </div>
  );
};

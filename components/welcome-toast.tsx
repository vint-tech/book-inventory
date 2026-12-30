'use client';

import { useEffect } from 'react';
import { toast } from 'sonner';
import { useI18n } from '@/lib/i18n/provider';

export function WelcomeToast() {
  const { t } = useI18n();

  useEffect(() => {
    // ignore if screen height is too small
    if (window.innerHeight < 650) return;
    if (!document.cookie.includes('books-toast=2')) {
      toast(t('welcomeTitle'), {
        id: 'books-toast',
        duration: Infinity,
        onDismiss: () => {
          document.cookie = 'books-toast=2; max-age=31536000; path=/';
        },
        description: (
          <>
            {t('welcomeDescription')}{' '}
            <a
              href="https://vercel.com/templates/next.js/next-book-inventory"
              className="text-blue-600 hover:underline"
              target="_blank"
            >
              {t('deployYourOwn')}
            </a>
            .
          </>
        ),
      });
    }
    // Re-runs on locale change; the same toast id updates it in place.
  }, [t]);

  return null;
}

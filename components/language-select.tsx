'use client';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Locale, MessageKey } from '@/lib/i18n/messages';
import { useI18n } from '@/lib/i18n/provider';

const OPTIONS: { value: Locale; label: MessageKey }[] = [
  { value: 'pt', label: 'uiLangPt' },
  { value: 'es', label: 'uiLangEs' },
  { value: 'en', label: 'uiLangEn' },
];

export function LanguageSelect() {
  const { locale, setLocale, t } = useI18n();

  return (
    <div>
      <Label htmlFor="ui-language">{t('interfaceLanguage')}</Label>
      <Select value={locale} onValueChange={(v) => setLocale(v as Locale)}>
        <SelectTrigger id="ui-language" className="mt-2">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {OPTIONS.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {t(option.label)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

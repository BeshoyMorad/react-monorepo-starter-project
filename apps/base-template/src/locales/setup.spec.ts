import { describe, it, expect, vi, afterAll } from 'vitest';
import type { ReactElement } from 'react';
import { toast } from 'sonner';
import * as yup from 'yup';
import { formatList, resetFormatDefaults } from '@workspace/core/utils/format';
import { notify } from '@workspace/core/utils/toast';
import { defaultYupMessages } from '@workspace/core/lib/yup';
import { commonEn } from '@workspace/locales';
// Loading the toaster registers the toast card, so the mocked `sonner` receives elements.
import '@workspace/ui/ui/sonner';
import i18n, { setLocale, setupI18n } from './index';

vi.mock('sonner', () => ({
  toast: { info: vi.fn(), success: vi.fn(), warning: vi.fn(), error: vi.fn() },
}));

afterAll(resetFormatDefaults);

const lastToastTitle = () =>
  ((vi.mocked(toast.success).mock.lastCall?.[0] as ReactElement).props as { title: string }).title;

const requiredMessage = async () => {
  const result = await yup
    .string()
    .required()
    .label('Name')
    .validate(undefined)
    .catch((err: yup.ValidationError) => err.message);
  return result;
};

// One call, and the three things the kit shows by itself follow the app language.
describe('setupI18n', () => {
  it('translates yup errors, formatter locale and default toast titles, and follows a switch', async () => {
    await setupI18n();
    await setLocale('en');

    expect(await requiredMessage()).toBe('Name is required');
    notify('success');
    expect(lastToastTitle()).toBe('Success');
    expect(formatList(['a', 'b'])).toBe('a and b');

    // The Arabic messages are loaded on demand, before the language switches.
    await setLocale('ar');
    expect(i18n.hasResourceBundle('ar', 'translation')).toBe(true);

    expect(await requiredMessage()).toBe('Name حقل مطلوب');
    notify('success');
    expect(lastToastTitle()).toBe('نجاح');
    expect(formatList(['أ', 'ب'])).toBe('أ وب');
    await vi.waitFor(() => expect(document.documentElement.getAttribute('dir')).toBe('rtl'));
  });

  it('interpolates `{name}` placeholders and picks plural forms', async () => {
    await setupI18n();
    await setLocale('en');

    expect(i18n.t('demo.pluralization.apples', { count: 0 })).toBe('no apples');
    expect(i18n.t('demo.pluralization.apples', { count: 1 })).toBe('one apple');
    expect(i18n.t('demo.pluralization.apples', { count: 5 })).toBe('5 apples');
  });
});

describe('the shared yup messages (packages/locales common/en.json)', () => {
  it('is the same text as the English defaults of lib/yup', () => {
    expect(commonEn.yup).toEqual(defaultYupMessages);
  });
});

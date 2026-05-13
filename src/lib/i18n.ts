import { getRequestConfig } from 'next-intl/server';
import { notFound } from 'next/navigation';

export const locales = ['en', 'ar'] as const;
export const defaultLocale = 'ar';

export default getRequestConfig(async ({ locale }) => {
  if (!locale || !(locales as readonly string[]).includes(locale)) notFound();
  const messages = (await import(`../messages/${locale}.json`)).default;
  return { messages, locale };
});

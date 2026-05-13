import { useTranslations } from 'next-intl';

export default function HomePage() {
  const t = useTranslations('Home.hero');

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-black text-white px-4">
      <h1 className="text-4xl md:text-6xl font-bold text-center font-display max-w-4xl">
        {t('title')}
      </h1>
      <p className="mt-6 text-lg md:text-xl text-gray-300 text-center max-w-2xl font-body">
        {t('subtitle')}
      </p>
      <div className="mt-10 flex flex-col sm:flex-row gap-4">
        <button className="px-8 py-3 bg-red text-white rounded-xl font-medium hover:opacity-90 transition-opacity">
          {t('ctaJoin')}
        </button>
        <button className="px-8 py-3 border border-white/20 text-white rounded-xl font-medium hover:bg-white/5 transition-colors">
          {t('ctaSchedule')}
        </button>
      </div>
    </main>
  );
}

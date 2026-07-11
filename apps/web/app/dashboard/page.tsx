'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { AlertBanner } from '@/components/alert-banner';
import { ChatWidget } from '@/components/chat-widget';
import { PreparednessPlan } from '@/components/preparedness-plan';
import { ThemeToggle } from '@/components/theme-toggle';
import { TravelAdvisoryCard } from '@/components/travel-advisory';
import { WeatherCard } from '@/components/weather-card';
import { useLanguage } from '@/lib/language-context';
import { loadProfile } from '@/lib/storage';
import type { UserProfile } from '@/lib/types';

export default function DashboardPage() {
  const { t, setLanguage } = useLanguage();
  const [profile, setProfile] = useState<UserProfile | null | undefined>(undefined);

  useEffect(() => {
    const stored = loadProfile();
    setProfile(stored);
    if (stored) setLanguage(stored.language);
  }, [setLanguage]);

  if (profile === undefined) {
    return <p className="p-8 text-center text-slate-500 dark:text-slate-400">{t.loading}</p>;
  }

  if (profile === null) {
    return (
      <div className="mx-auto max-w-md p-8 text-center">
        <p className="mb-4 text-slate-600 dark:text-slate-400">We need a few details before we can build your plan.</p>
        <Link
          href="/"
          className="inline-block rounded-lg bg-monsoon-500 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-monsoon-600"
        >
          {t.editProfile}
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1600px] px-4 py-8 sm:px-6 lg:px-10">
      <header className="mb-6 flex items-center justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-monsoon-500 text-white">
            <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
              <path
                d="M6 14a5 5 0 0 1 1-9.9A6 6 0 0 1 18 7a4.5 4.5 0 0 1-1 8.9H7a1 1 0 0 1-1-1.9Z"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">{t.appName}</h1>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/" className="text-sm font-medium text-monsoon-600 hover:text-monsoon-700 hover:underline dark:text-monsoon-400">
            {t.editProfile}
          </Link>
          <ThemeToggle />
        </div>
      </header>

      <div className="mb-6">
        <AlertBanner location={profile.location} />
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,22rem)_1fr]">
        <div className="flex flex-col gap-6">
          <WeatherCard location={profile.location} />
          <TravelAdvisoryCard homeLocation={profile.location} />
        </div>

        <PreparednessPlan profile={profile} />
      </div>

      <ChatWidget locationContext={profile.location} />
    </div>
  );
}

import { ProfileForm } from '@/components/profile-form';
import { ThemeToggle } from '@/components/theme-toggle';

const RAIN_CLOUD_PATH = (
  <>
    <path
      d="M6 14a5 5 0 0 1 1-9.9A6 6 0 0 1 18 7a4.5 4.5 0 0 1-1 8.9H7a1 1 0 0 1-1-1.9Z"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path d="M8 18v2M12 18v3M16 18v2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </>
);

const FEATURES = [
  {
    title: 'Personalized preparedness plans',
    description: 'Tailored to your household size, dwelling type, and vulnerable members.',
  },
  {
    title: 'Live weather-aware guidance',
    description: 'Grounded in real-time forecasts for your exact location — never static advice.',
  },
  {
    title: 'Multilingual, always on',
    description: 'Ask questions and get alerts in the language your household is most comfortable with.',
  },
];

export default function OnboardingPage() {
  return (
    <div className="lg:grid lg:min-h-screen lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-gradient-to-br from-monsoon-600 via-monsoon-700 to-monsoon-900 lg:flex lg:flex-col lg:justify-between lg:p-12 xl:p-16">
        <div className="flex items-center gap-3 text-white">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15">
            <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
              {RAIN_CLOUD_PATH}
            </svg>
          </span>
          <span className="text-lg font-semibold">Monsoon Mitra</span>
        </div>

        <div className="max-w-md text-white">
          <h1 className="text-4xl font-bold tracking-tight xl:text-5xl">
            Weather the monsoon with a plan, not guesswork.
          </h1>
          <p className="mt-4 text-lg text-monsoon-100">
            GenAI-powered preparedness, grounded in live weather data for your household.
          </p>
        </div>

        <ul className="max-w-md space-y-5">
          {FEATURES.map((feature) => (
            <li key={feature.title} className="flex gap-3 text-white">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/15">
                <svg viewBox="0 0 20 20" fill="none" className="h-3.5 w-3.5">
                  <path d="M4 10.5 8 14l8-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <div>
                <p className="font-semibold">{feature.title}</p>
                <p className="text-sm text-monsoon-100">{feature.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col justify-center px-4 py-10 sm:px-8 sm:py-16 lg:px-12 lg:py-16 xl:px-20">
        <div className="mx-auto w-full max-w-xl">
          <div className="mb-4 flex items-center justify-between lg:justify-end">
            <div className="flex items-center gap-2 lg:hidden">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-monsoon-500 text-white">
                <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                  {RAIN_CLOUD_PATH}
                </svg>
              </span>
              <span className="text-lg font-bold text-slate-900 dark:text-white">Monsoon Mitra</span>
            </div>
            <ThemeToggle />
          </div>

          <header className="mb-6">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              Get your monsoon preparedness plan
            </h1>
            <p className="mt-2 text-base text-slate-500 dark:text-slate-400">
              Tell us about your household so we can personalize it.
            </p>
          </header>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900 sm:p-8">
            <ProfileForm />
          </div>
        </div>
      </div>
    </div>
  );
}

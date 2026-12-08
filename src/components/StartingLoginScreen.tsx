import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Globe,
  Lock,
  Mail,
  Moon,
  Sun,
  User,
} from 'lucide-react';
import { LanguageCode, UserProfile } from '../types/heritage';
import { t, tr } from '../i18n/translations';
import { publicAssetUrl } from '../utils/publicAssetUrl';

interface StartingLoginScreenProps {
  lang: LanguageCode;
  theme: 'light' | 'dark';
  onToggleLang: () => void;
  onToggleTheme: () => void;
  onAuthSuccess: (user: UserProfile, token: string) => void;
  onContinueAsGuest: () => void;
}

export const StartingLoginScreen: React.FC<StartingLoginScreenProps> = ({
  lang,
  theme,
  onToggleLang,
  onToggleTheme,
  onAuthSuccess,
  onContinueAsGuest,
}) => {
  const [authTab, setAuthTab] = useState<'login' | 'register' | 'forgot'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [resetCode, setResetCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [resetStep, setResetStep] = useState<'request' | 'confirm'>('request');
  const [resetHint, setResetHint] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [infoMsg, setInfoMsg] = useState('');

  const switchTab = (tab: 'login' | 'register' | 'forgot') => {
    setAuthTab(tab);
    setError('');
    setInfoMsg('');
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setInfoMsg('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || tr(lang, 'Invalid email or password.', 'ತಪ್ಪಾದ ಇಮೇಲ್ ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್.'));
      } else {
        onAuthSuccess(data.user, data.token);
      }
    } catch {
      setError(tr(lang, 'Network error during sign in.', 'ಲಾಗಿನ್ ಸಮಯದಲ್ಲಿ ನೆಟ್‌ವರ್ಕ್ ದೋಷ.'));
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setInfoMsg('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, preferredLanguage: lang }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || tr(lang, 'Registration failed.', 'ನೋಂದಣಿ ವಿಫಲವಾಗಿದೆ.'));
      } else {
        onAuthSuccess(data.user, data.token);
      }
    } catch {
      setError(tr(lang, 'Network error during registration.', 'ನೋಂದಣಿ ಸಮಯದಲ್ಲಿ ನೆಟ್‌ವರ್ಕ್ ದೋಷ.'));
    } finally {
      setLoading(false);
    }
  };

  const handleForgotRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setInfoMsg('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || tr(lang, 'Unable to process password reset.', 'ಮರುಹೊಂದಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.'));
      } else {
        setInfoMsg(data.message);
        setResetHint(data.demoVerificationHint || null);
        setResetStep('confirm');
      }
    } catch {
      setError(tr(lang, 'Network error.', 'ನೆಟ್‌ವರ್ಕ್ ದೋಷ.'));
    } finally {
      setLoading(false);
    }
  };

  const handleResetConfirm = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, code: resetCode, newPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || tr(lang, 'Reset failed.', 'ಮರುಹೊಂದಿಕೆ ವಿಫಲವಾಗಿದೆ.'));
      } else {
        setInfoMsg(data.message);
        setAuthTab('login');
        setResetStep('request');
        setPassword('');
      }
    } catch {
      setError(tr(lang, 'Network error.', 'ನೆಟ್‌ವರ್ಕ್ ದೋಷ.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F4EE] dark:bg-[#0E1713] text-[#1C1917] dark:text-[#ECE7DC] transition-colors">
      {/* Minimal Top Utility Bar */}
      <header className="w-full border-b border-stone-200 dark:border-[#24382F] bg-[#FBF9F5]/95 dark:bg-[#0E1713]/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="whitespace-nowrap shrink-0">
            <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#143628] dark:text-[#ECE7DC]">
              {t(lang, 'brandName')}
            </span>
            <span className="ml-2 text-xs font-medium text-[#9A3412] dark:text-[#D97757]">
              {t(lang, 'brandLocation')}
            </span>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onToggleLang}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-300 dark:border-[#2A4237] bg-white dark:bg-[#14211B] text-xs font-medium hover:bg-stone-100 dark:hover:bg-[#1D2F27] whitespace-nowrap"
              aria-label="Switch English or Kannada"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{lang === 'en' ? 'EN / ಕನ್ನಡ' : 'ಕನ್ನಡ / EN'}</span>
            </button>
            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-300 dark:border-[#2A4237] bg-white dark:bg-[#14211B] text-xs font-medium hover:bg-stone-100 dark:hover:bg-[#1D2F27] whitespace-nowrap"
              aria-label="Toggle Light or Dark mode"
            >
              {theme === 'light' ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
              <span>{theme === 'light' ? t(lang, 'darkMode') : t(lang, 'lightMode')}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Split Editorial Login Canvas */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left: Archival Editorial Introduction & Visual Plate */}
        <section className="lg:col-span-7 space-y-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs uppercase tracking-widest text-[#9A3412] dark:text-[#D97757] font-medium">
              {tr(
                lang,
                'Coastal Karnataka Living Archive · Moodbidri & Mangaluru',
                'ಕರಾವಳಿ ಕರ್ನಾಟಕದ ಜೀವಂತ ಸಂಗ್ರಹ · ಮೂಡುಬಿದಿರೆ ಮತ್ತು ಮಂಗಳೂರು',
              )}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold leading-tight text-balance text-[#1C1917] dark:text-[#ECE7DC]">
              {tr(
                lang,
                'Enter the Digital Heritage Archive of Moodbidre & Manglore',
                'ಮೂಡುಬಿದಿರೆ ಮತ್ತು ಮಂಗಳೂರಿನ ಡಿಜಿಟಲ್ ಪರಂಪರೆ ಸಂಗ್ರಹಕ್ಕೆ ಪ್ರವೇಶಿಸಿ',
              )}
            </h1>
            <p className="text-sm sm:text-base text-stone-600 dark:text-stone-300 leading-relaxed max-w-prose">
              {tr(
                lang,
                'Explore 60 verified heritage places—temples, Jain basadis, forts, historic wells, lakes, and fairgrounds—with darshan schedules, administration details, traditional dances, folk music, and bilingual historical records.',
                'ಮೂಡುಬಿದಿರೆ, ಮಂಗಳೂರು ಮತ್ತು 30 ಕಿ.ಮೀ ಸುತ್ತಳತೆಯ 60 ದೃಢೀಕೃತ ಪರಂಪರೆ ತಾಣಗಳು—ದೇವಾಲಯಗಳು, ಬಸದಿಗಳು, ಕೋಟೆಗಳು, ಬಾವಿಗಳು, ಕೆರೆಗಳು, ಜಾನಪದ ನೃತ್ಯ ಮತ್ತು ಸಂಗೀತದ ಸಂಪೂರ್ಣ ಮಾಹಿತಿಯನ್ನು ಅನ್ವೇಷಿಸಿ.',
              )}
            </p>
          </div>

          <figure className="space-y-2">
            <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-stone-200 dark:border-[#24382F] bg-stone-100 dark:bg-[#14211B]">
              <img
                src={publicAssetUrl('/images/heritage/saavira-kambada-basadi.jpg')}
                alt={tr(
                  lang,
                  'Saavira Kambada Basadi stone pillared hall in Moodbidri',
                  'ಮೂಡುಬಿದಿರೆಯ ಸಾವಿರ ಕಂಬದ ಬಸದಿ',
                )}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 text-white space-y-1">
                <p className="text-xs uppercase tracking-widest text-stone-300">
                  {tr(lang, 'Moodbidri · 1430 CE', 'ಮೂಡುಬಿದಿರೆ · ಕ್ರಿ.ಶ. 1430')}
                </p>
                <p className="font-display text-xl sm:text-2xl font-semibold">
                  {tr(
                    lang,
                    'Tribhuvana Tilaka Chudamani (Saavira Kambada) Basadi',
                    'ತ್ರಿಭುವನ ತಿಲಕ ಚೂಡಾಮಣಿ (ಸಾವಿರ ಕಂಬದ) ಬಸದಿ',
                  )}
                </p>
              </div>
            </div>
            <figcaption className="text-xs font-serif italic text-stone-500 dark:text-stone-400">
              {tr(
                lang,
                'Fig. 1 — Archival photograph of Moodbidri’s 15th-century granite pillared Jain Basadi.',
                'ಚಿತ್ರ 1 — ಮೂಡುಬಿದಿರೆಯ 15ನೇ ಶತಮಾನದ ಸಾವಿರ ಕಂಬದ ಬಸದಿಯ ದೃಶ್ಯ.',
              )}
            </figcaption>
          </figure>
        </section>

        {/* Right: Sign In / Create Account Panel */}
        <section className="lg:col-span-5">
          <div className="p-6 sm:p-8 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] space-y-6">
            <div className="space-y-1.5 border-b border-stone-200 dark:border-[#24382F] pb-4">
              <p className="text-xs uppercase tracking-widest text-[#9A3412] dark:text-[#D97757] font-medium">
                {tr(lang, 'Portal Access', 'ಜಾಲತಾಣ ಪ್ರವೇಶ')}
              </p>
              <h2 className="font-display text-3xl font-semibold text-[#1C1917] dark:text-[#ECE7DC]">
                {authTab === 'login'
                  ? tr(lang, 'Visitor Sign In', 'ಸಂದರ್ಶಕರ ಲಾಗಿನ್')
                  : authTab === 'register'
                    ? tr(lang, 'Create Visitor Account', 'ಹೊಸ ಖಾತೆ ತೆರೆಯಿರಿ')
                    : tr(lang, 'Reset Password', 'ಪಾಸ್‌ವರ್ಡ್ ಮರುಹೊಂದಿಸಿ')}
              </h2>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                {tr(
                  lang,
                  'Sign in to save favourite heritage places, trails, and community submissions.',
                  'ನಿಮ್ಮ ಮೆಚ್ಚಿನ ಪರಂಪರೆ ತಾಣಗಳು, ಮಾರ್ಗಗಳು ಮತ್ತು ಕೊಡುಗೆಗಳನ್ನು ಉಳಿಸಲು ಲಾಗಿನ್ ಆಗಿ.',
                )}
              </p>
            </div>

            {/* Segmented Mode Control */}
            <div className="flex gap-1 p-1 rounded-lg bg-stone-200/70 dark:bg-[#0E1713]">
              <button
                type="button"
                onClick={() => switchTab('login')}
                className={`flex-1 py-2 px-3 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                  authTab === 'login'
                    ? 'bg-white dark:bg-[#24382F] text-[#1C1917] dark:text-white shadow-xs'
                    : 'text-stone-600 dark:text-stone-400 hover:text-[#1C1917] dark:hover:text-white'
                }`}
              >
                {tr(lang, 'Sign In', 'ಲಾಗಿನ್')}
              </button>
              <button
                type="button"
                onClick={() => switchTab('register')}
                className={`flex-1 py-2 px-3 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                  authTab === 'register'
                    ? 'bg-white dark:bg-[#24382F] text-[#1C1917] dark:text-white shadow-xs'
                    : 'text-stone-600 dark:text-stone-400 hover:text-[#1C1917] dark:hover:text-white'
                }`}
              >
                {tr(lang, 'Create Account', 'ಖಾತೆ ತೆರೆಯಿರಿ')}
              </button>
              <button
                type="button"
                onClick={() => switchTab('forgot')}
                className={`flex-1 py-2 px-3 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                  authTab === 'forgot'
                    ? 'bg-white dark:bg-[#24382F] text-[#1C1917] dark:text-white shadow-xs'
                    : 'text-stone-600 dark:text-stone-400 hover:text-[#1C1917] dark:hover:text-white'
                }`}
              >
                {tr(lang, 'Reset', 'ಮರುಹೊಂದಿಸಿ')}
              </button>
            </div>

            {error && (
              <div
                role="alert"
                className="flex items-start gap-2.5 p-3 rounded-lg bg-red-50 dark:bg-red-950/40 text-red-800 dark:text-red-200 text-xs border border-red-200 dark:border-red-900"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {infoMsg && (
              <div
                role="status"
                className="flex items-start gap-2.5 p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 text-xs border border-emerald-200 dark:border-emerald-900"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{infoMsg}</span>
              </div>
            )}

            {authTab === 'login' && (
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label htmlFor="start-login-email" className="block text-xs font-medium mb-1.5">
                    {tr(lang, 'Email Address', 'ಇಮೇಲ್ ವಿಳಾಸ')}
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      id="start-login-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="visitor@example.com"
                      className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-stone-300 dark:border-[#2A4237] bg-white dark:bg-[#0E1713] text-sm outline-none focus-visible:ring-2 focus-visible:ring-[#143628]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="start-login-password" className="block text-xs font-medium mb-1.5">
                    {tr(lang, 'Password', 'ಪಾಸ್‌ವರ್ಡ್')}
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      id="start-login-password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={tr(lang, 'Enter your password', 'ನಿಮ್ಮ ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ')}
                      className="w-full pl-9 pr-10 py-2.5 rounded-lg border border-stone-300 dark:border-[#2A4237] bg-white dark:bg-[#0E1713] text-sm outline-none focus-visible:ring-2 focus-visible:ring-[#143628]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-2.5 px-5 rounded-lg bg-[#143628] hover:bg-[#1B4332] dark:bg-[#2D6A4F] dark:hover:bg-[#40916C] text-white text-sm font-medium transition-colors disabled:opacity-60 inline-flex items-center justify-center gap-2"
                >
                  <span>
                    {loading
                      ? tr(lang, 'Signing in...', 'ಲಾಗಿನ್ ಆಗುತ್ತಿದೆ...')
                      : tr(lang, 'Sign In & Enter Website', 'ಲಾಗಿನ್ ಆಗಿ ವೆಬ್‌ಸೈಟ್ ಪ್ರವೇಶಿಸಿ')}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <p className="text-xs text-stone-500 dark:text-stone-400 text-center">
                  {tr(lang, 'New visitor?', 'ಹೊಸ ಸಂದರ್ಶಕರೇ?')}{' '}
                  <button
                    type="button"
                    onClick={() => switchTab('register')}
                    className="font-semibold text-[#9A3412] dark:text-[#D97757] hover:underline"
                  >
                    {tr(lang, 'Create an account', 'ಹೊಸ ಖಾತೆ ತೆರೆಯಿರಿ')}
                  </button>
                </p>
              </form>
            )}

            {authTab === 'register' && (
              <form onSubmit={handleRegister} className="space-y-4">
                <div>
                  <label htmlFor="start-reg-name" className="block text-xs font-medium mb-1.5">
                    {tr(lang, 'Full Name', 'ಪೂರ್ಣ ಹೆಸರು')}
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      id="start-reg-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={tr(lang, 'e.g., Ananya Shetty', 'ಉದಾ., ಅನನ್ಯ ಶೆಟ್ಟಿ')}
                      className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-stone-300 dark:border-[#2A4237] bg-white dark:bg-[#0E1713] text-sm outline-none focus-visible:ring-2 focus-visible:ring-[#143628]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="start-reg-email" className="block text-xs font-medium mb-1.5">
                    {tr(lang, 'Email Address', 'ಇಮೇಲ್ ವಿಳಾಸ')}
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      id="start-reg-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="visitor@example.com"
                      className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-stone-300 dark:border-[#2A4237] bg-white dark:bg-[#0E1713] text-sm outline-none focus-visible:ring-2 focus-visible:ring-[#143628]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="start-reg-password" className="block text-xs font-medium mb-1.5">
                    {tr(lang, 'Password (min 8 characters)', 'ಪಾಸ್‌ವರ್ಡ್ (ಕನಿಷ್ಠ 8 ಅಕ್ಷರಗಳು)')}
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      id="start-reg-password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={8}
                      autoComplete="new-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={tr(lang, 'Minimum 8 characters', 'ಕನಿಷ್ಠ 8 ಅಕ್ಷರಗಳು')}
                      className="w-full pl-9 pr-10 py-2.5 rounded-lg border border-stone-300 dark:border-[#2A4237] bg-white dark:bg-[#0E1713] text-sm outline-none focus-visible:ring-2 focus-visible:ring-[#143628]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-2.5 px-5 rounded-lg bg-[#143628] hover:bg-[#1B4332] dark:bg-[#2D6A4F] dark:hover:bg-[#40916C] text-white text-sm font-medium transition-colors disabled:opacity-60 inline-flex items-center justify-center gap-2"
                >
                  <span>
                    {loading
                      ? tr(lang, 'Creating Account...', 'ಖಾತೆ ರಚಿಸಲಾಗುತ್ತಿದೆ...')
                      : tr(lang, 'Create Account & Enter', 'ಖಾತೆ ತೆರೆದು ಪ್ರವೇಶಿಸಿ')}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}

            {authTab === 'forgot' && (
              resetStep === 'request' ? (
                <form onSubmit={handleForgotRequest} className="space-y-4">
                  <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                    {tr(
                      lang,
                      'Enter your registered email address to generate a 6-digit password reset code.',
                      '6-ಅಂಕಿಯ ಪಾಸ್‌ವರ್ಡ್ ಮರುಹೊಂದಿಕೆ ಕೋಡ್ ಪಡೆಯಲು ನಿಮ್ಮ ನೋಂದಾಯಿತ ಇಮೇಲ್ ನಮೂದಿಸಿ.',
                    )}
                  </p>
                  <div>
                    <label htmlFor="start-forgot-email" className="block text-xs font-medium mb-1.5">
                      {tr(lang, 'Registered Email', 'ನೋಂದಾಯಿತ ಇಮೇಲ್')}
                    </label>
                    <input
                      id="start-forgot-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="visitor@example.com"
                      className="w-full px-3 py-2.5 rounded-lg border border-stone-300 dark:border-[#2A4237] bg-white dark:bg-[#0E1713] text-sm outline-none focus-visible:ring-2 focus-visible:ring-[#143628]"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-2.5 px-5 rounded-lg bg-[#9A3412] hover:bg-[#7C2D12] text-white text-sm font-medium transition-colors disabled:opacity-60"
                  >
                    {tr(lang, 'Request Reset Code', 'ಮರುಹೊಂದಿಕೆ ಕೋಡ್ ಪಡೆಯಿರಿ')}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleResetConfirm} className="space-y-4">
                  {resetHint && (
                    <p className="text-xs p-2.5 rounded-lg bg-stone-100 dark:bg-[#0E1713] border border-stone-200 dark:border-[#24382F] font-mono-tabular">
                      {tr(lang, 'Verification code:', 'ದೃಢೀಕರಣ ಕೋಡ್:')} <strong>{resetHint}</strong>
                    </p>
                  )}
                  <input
                    type="text"
                    required
                    value={resetCode}
                    onChange={(e) => setResetCode(e.target.value)}
                    placeholder={tr(lang, '6-digit verification code', '6-ಅಂಕಿಯ ದೃಢೀಕರಣ ಕೋಡ್')}
                    className="w-full px-3 py-2.5 rounded-lg border border-stone-300 dark:border-[#2A4237] bg-white dark:bg-[#0E1713] text-sm outline-none"
                  />
                  <input
                    type="password"
                    required
                    minLength={8}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder={tr(lang, 'New password (min 8 chars)', 'ಹೊಸ ಪಾಸ್‌ವರ್ಡ್ (ಕನಿಷ್ಠ 8 ಅಕ್ಷರ)')}
                    className="w-full px-3 py-2.5 rounded-lg border border-stone-300 dark:border-[#2A4237] bg-white dark:bg-[#0E1713] text-sm outline-none"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-2.5 px-5 rounded-lg bg-[#143628] hover:bg-[#1B4332] text-white text-sm font-medium transition-colors disabled:opacity-60"
                  >
                    {tr(lang, 'Confirm New Password', 'ಹೊಸ ಪಾಸ್‌ವರ್ಡ್ ದೃಢೀಕರಿಸಿ')}
                  </button>
                </form>
              )
            )}

            {/* Guest / Browse Option */}
            <div className="pt-4 border-t border-stone-200 dark:border-[#24382F] flex flex-col gap-2 text-center">
              <button
                type="button"
                onClick={onContinueAsGuest}
                className="w-full py-2.5 px-4 rounded-lg border border-stone-300 dark:border-[#2A4237] hover:bg-stone-100 dark:hover:bg-[#192821] text-xs font-medium text-stone-700 dark:text-stone-200 transition-colors inline-flex items-center justify-center gap-1.5"
              >
                <span>{tr(lang, 'Continue as Guest without signing in', 'ಲಾಗಿನ್ ಇಲ್ಲದೆ ಅತಿಥಿಯಾಗಿ ಮುಂದುವರಿಯಿರಿ')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

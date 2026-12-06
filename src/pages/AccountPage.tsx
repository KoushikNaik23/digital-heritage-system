import React, { useState } from 'react';
import {
  User,
  Heart,
  LogOut,
  AlertCircle,
  CheckCircle2,
  Clock,
  Route,
  ArrowUpRight,
} from 'lucide-react';
import { CULTURAL_TRAILS } from '../data/karavaliData';
import { CATEGORY_KN, DISTRICT_KN, tr } from '../i18n/translations';
import {
  CommunityContribution,
  FestivalItem,
  HeritagePlace,
  LanguageCode,
  UserProfile,
} from '../types/heritage';

const TRAIL_KN_MAP: Record<string, { name: string; duration: string }> = {
  'trail-moodbidri-basadi': { name: 'ಮೂಡುಬಿದಿರೆ ಜೈನ ಬಸದಿ ಪರಂಪರೆ ನಡಿಗೆ', duration: '2.5 – 3 ಗಂಟೆಗಳು (ನಡಿಗೆ)' },
  'trail-mangaluru-maritime': { name: 'ಮಂಗಳೂರು ಬಂದರು ಮತ್ತು ಕರಾವಳಿ ಕೋಟೆ ಮಾರ್ಗ', duration: 'ಅರ್ಧ ದಿನ (ವಾಹನ / ಸೈಕಲ್)' },
  'trail-alupa-sacred': { name: 'ಪ್ರಾಚೀನ ಆಳುಪ ಮತ್ತು ಗುಡ್ಡದ ಪರಂಪರೆ ಸುತ್ತು', duration: '3 – 4 ಗಂಟೆಗಳು (ವಾಹನ)' },
};

interface AccountPageProps {
  lang: LanguageCode;
  theme: 'light' | 'dark';
  textScale: 'normal' | 'large';
  user: UserProfile | null;
  authToken: string | null;
  places: HeritagePlace[];
  festivals: FestivalItem[];
  favourites: string[];
  favouriteFestivals: string[];
  savedTrails: string[];
  recentlyViewed: string[];
  userContributions: CommunityContribution[];
  onAuthSuccess: (user: UserProfile, token: string) => void;
  onLogout: () => void;
  onSelectPlace: (id: string) => void;
  onToggleLang: () => void;
  onToggleTheme: () => void;
  onToggleTextScale: () => void;
  onToggleSavedTrail: (id: string) => void;
}

export const AccountPage: React.FC<AccountPageProps> = ({
  lang,
  theme,
  textScale,
  user,
  places,
  festivals,
  favourites,
  favouriteFestivals,
  savedTrails,
  recentlyViewed,
  userContributions,
  onAuthSuccess,
  onLogout,
  onSelectPlace,
  onToggleLang,
  onToggleTheme,
  onToggleTextScale,
  onToggleSavedTrail,
}) => {
  const [authTab, setAuthTab] = useState<'login' | 'register' | 'forgot'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [resetCode, setResetCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [resetStep, setResetStep] = useState<'request' | 'confirm'>('request');
  const [resetHint, setResetHint] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [infoMsg, setInfoMsg] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || tr(lang, 'Login failed.', 'ಲಾಗಿನ್ ವಿಫಲವಾಗಿದೆ.'));
      } else {
        onAuthSuccess(data.user, data.token);
      }
    } catch {
      setError(tr(lang, 'Network error during login.', 'ಲಾಗಿನ್ ಸಮಯದಲ್ಲಿ ನೆಟ್‌ವರ್ಕ್ ದೋಷ.'));
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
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
        setError(data.error || tr(lang, 'Unable to process reset.', 'ಮರುಹೊಂದಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.'));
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
      }
    } catch {
      setError(tr(lang, 'Network error.', 'ನೆಟ್‌ವರ್ಕ್ ದೋಷ.'));
    } finally {
      setLoading(false);
    }
  };

  const favPlaces = places.filter((p) => favourites.includes(p.id));
  const favFests = festivals.filter((f) => favouriteFestivals.includes(f.id));
  const recentPlaces = recentlyViewed
    .map((id) => places.find((p) => p.id === id))
    .filter((p): p is HeritagePlace => Boolean(p));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="border-b border-stone-200 dark:border-[#24382F] pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-widest text-[#9A3412] dark:text-[#D97757] font-medium">
            {tr(lang, 'Visitor Account & Saved Archive', 'ಸಂದರ್ಶಕರ ಖಾತೆ ಮತ್ತು ಉಳಿಸಿದ ಸಂಗ್ರಹ')}
          </p>
          <h1 className="font-display text-4xl font-semibold mt-1">
            {user
              ? tr(lang, `Welcome, ${user.name}`, `ಸ್ವಾಗತ, ${user.name}`)
              : tr(lang, 'Account, Favourites & Preferences', 'ಖಾತೆ, ಮೆಚ್ಚಿನವು ಮತ್ತು ಆದ್ಯತೆಗಳು')}
          </h1>
        </div>
        {user && (
          <button
            onClick={onLogout}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-stone-300 dark:border-[#2A4237] text-xs font-medium hover:bg-stone-100 dark:hover:bg-[#1D2F27] whitespace-nowrap"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>{tr(lang, 'Sign Out', 'ಲಾಗ್ ಔಟ್')}</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Auth Card or Profile Preferences */}
        <div className="lg:col-span-5 space-y-6">
          {!user ? (
            <div className="p-6 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] space-y-5">
              <div className="flex gap-1 p-1 rounded-lg bg-stone-200/70 dark:bg-[#0E1713]">
                <button
                  onClick={() => {
                    setAuthTab('login');
                    setError('');
                  }}
                  className={`flex-1 py-2 rounded text-xs font-medium ${
                    authTab === 'login' ? 'bg-white dark:bg-[#24382F] shadow-xs' : 'text-stone-500'
                  }`}
                >
                  {tr(lang, 'Sign In', 'ಲಾಗಿನ್')}
                </button>
                <button
                  onClick={() => {
                    setAuthTab('register');
                    setError('');
                  }}
                  className={`flex-1 py-2 rounded text-xs font-medium ${
                    authTab === 'register' ? 'bg-white dark:bg-[#24382F] shadow-xs' : 'text-stone-500'
                  }`}
                >
                  {tr(lang, 'Create Account', 'ಖಾತೆ ತೆರೆಯಿರಿ')}
                </button>
                <button
                  onClick={() => {
                    setAuthTab('forgot');
                    setError('');
                  }}
                  className={`flex-1 py-2 rounded text-xs font-medium ${
                    authTab === 'forgot' ? 'bg-white dark:bg-[#24382F] shadow-xs' : 'text-stone-500'
                  }`}
                >
                  {tr(lang, 'Reset', 'ಮರುಹೊಂದಿಸಿ')}
                </button>
              </div>

              {error && (
                <div className="flex items-center gap-2 p-3 rounded-lg bg-red-50 dark:bg-red-950/40 text-red-800 dark:text-red-200 text-xs border border-red-200 dark:border-red-900">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {infoMsg && (
                <div className="flex items-center gap-2 p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 text-xs border border-emerald-200 dark:border-emerald-900">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{infoMsg}</span>
                </div>
              )}

              {authTab === 'login' && (
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium mb-1">
                      {tr(lang, 'Email Address', 'ಇಮೇಲ್ ವಿಳಾಸ')}
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-lg border border-stone-300 dark:border-[#2A4237] bg-white dark:bg-[#0E1713] text-sm outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">
                      {tr(lang, 'Password', 'ಪಾಸ್‌ವರ್ಡ್')}
                    </label>
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-lg border border-stone-300 dark:border-[#2A4237] bg-white dark:bg-[#0E1713] text-sm outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-2.5 rounded-lg bg-[#143628] hover:bg-[#1B4332] text-white text-sm font-medium disabled:opacity-60"
                  >
                    {loading
                      ? tr(lang, 'Signing in...', 'ಲಾಗಿನ್ ಆಗುತ್ತಿದೆ...')
                      : tr(lang, 'Sign In to Heritage Account', 'ಪರಂಪರೆ ಖಾತೆಗೆ ಲಾಗಿನ್ ಆಗಿ')}
                  </button>
                </form>
              )}

              {authTab === 'register' && (
                <form onSubmit={handleRegister} className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium mb-1">
                      {tr(lang, 'Full Name', 'ಪೂರ್ಣ ಹೆಸರು')}
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={tr(lang, 'e.g., Ananya Shetty', 'ಉದಾ., ಅನನ್ಯ ಶೆಟ್ಟಿ')}
                      className="w-full px-3 py-2.5 rounded-lg border border-stone-300 dark:border-[#2A4237] bg-white dark:bg-[#0E1713] text-sm outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">
                      {tr(lang, 'Email Address', 'ಇಮೇಲ್ ವಿಳಾಸ')}
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-lg border border-stone-300 dark:border-[#2A4237] bg-white dark:bg-[#0E1713] text-sm outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">
                      {tr(lang, 'Password (min 8 chars)', 'ಪಾಸ್‌ವರ್ಡ್ (ಕನಿಷ್ಠ 8 ಅಕ್ಷರಗಳು)')}
                    </label>
                    <input
                      type="password"
                      required
                      minLength={8}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-lg border border-stone-300 dark:border-[#2A4237] bg-white dark:bg-[#0E1713] text-sm outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-2.5 rounded-lg bg-[#143628] hover:bg-[#1B4332] text-white text-sm font-medium disabled:opacity-60"
                  >
                    {loading
                      ? tr(lang, 'Creating Account...', 'ಖಾತೆ ರಚಿಸಲಾಗುತ್ತಿದೆ...')
                      : tr(lang, 'Register Visitor Account', 'ಸಂದರ್ಶಕರ ಖಾತೆ ನೋಂದಾಯಿಸಿ')}
                  </button>
                </form>
              )}

              {authTab === 'forgot' && (
                resetStep === 'request' ? (
                  <form onSubmit={handleForgotRequest} className="space-y-4">
                    <p className="text-xs text-stone-600 dark:text-stone-400">
                      {tr(
                        lang,
                        'Enter your registered email to receive a 6-digit password reset code.',
                        '6-ಅಂಕಿಯ ಪಾಸ್‌ವರ್ಡ್ ಮರುಹೊಂದಿಕೆ ಕೋಡ್ ಪಡೆಯಲು ನಿಮ್ಮ ನೋಂದಾಯಿತ ಇಮೇಲ್ ನಮೂದಿಸಿ.',
                      )}
                    </p>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={tr(lang, 'Registered email', 'ನೋಂದಾಯಿತ ಇಮೇಲ್')}
                      className="w-full px-3 py-2.5 rounded-lg border border-stone-300 dark:border-[#2A4237] bg-white dark:bg-[#0E1713] text-sm outline-none"
                    />
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-2.5 rounded-lg bg-[#9A3412] text-white text-sm font-medium"
                    >
                      {tr(lang, 'Request Reset Code', 'ಮರುಹೊಂದಿಕೆ ಕೋಡ್ ಪಡೆಯಿರಿ')}
                    </button>
                  </form>
                ) : (
                  <form onSubmit={handleResetConfirm} className="space-y-4">
                    {resetHint && (
                      <p className="text-xs p-2.5 rounded bg-stone-100 dark:bg-[#0E1713] font-mono-tabular">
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
                      className="w-full py-2.5 rounded-lg bg-[#143628] text-white text-sm font-medium"
                    >
                      {tr(lang, 'Confirm New Password', 'ಹೊಸ ಪಾಸ್‌ವರ್ಡ್ ದೃಢೀಕರಿಸಿ')}
                    </button>
                  </form>
                )
              )}
            </div>
          ) : (
            <div className="p-6 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-[#143628] text-white flex items-center justify-center">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-semibold">{user.name}</h2>
                  <p className="text-xs text-stone-500 dark:text-stone-400">{user.email}</p>
                </div>
              </div>
              <p className="text-xs text-stone-600 dark:text-stone-300">
                {tr(
                  lang,
                  'Your saved heritage sites, favourite festivals, and route bookmarks sync with your active session.',
                  'ನಿಮ್ಮ ಉಳಿಸಿದ ಪರಂಪರೆ ತಾಣಗಳು, ಮೆಚ್ಚಿನ ಹಬ್ಬಗಳು ಮತ್ತು ಮಾರ್ಗಗಳು ನಿಮ್ಮ ಸಕ್ರಿಯ ಸೆಷನ್‌ನೊಂದಿಗೆ ಸಿಂಕ್ ಆಗುತ್ತವೆ.',
                )}
              </p>
            </div>
          )}

          {/* Accessibility & Interface Preferences */}
          <div className="p-6 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] space-y-4">
            <h3 className="font-display text-2xl font-semibold">
              {tr(lang, 'Language & Display Preferences', 'ಭಾಷೆ ಮತ್ತು ಪ್ರದರ್ಶನ ಆದ್ಯತೆಗಳು')}
            </h3>
            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span>{tr(lang, 'Portal Language', 'ಜಾಲತಾಣದ ಭಾಷೆ')}</span>
                <button
                  onClick={onToggleLang}
                  className="px-3 py-1.5 rounded-lg border border-stone-300 dark:border-[#2A4237] font-medium whitespace-nowrap"
                >
                  {lang === 'en' ? 'English (Switch to ಕನ್ನಡ)' : 'ಕನ್ನಡ (English ಗೆ ಬದಲಿಸಿ)'}
                </button>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span>{tr(lang, 'Appearance Theme', 'ನೋಟದ ಥೀಮ್')}</span>
                <button
                  onClick={onToggleTheme}
                  className="px-3 py-1.5 rounded-lg border border-stone-300 dark:border-[#2A4237] font-medium whitespace-nowrap"
                >
                  {theme === 'light'
                    ? tr(lang, 'Light Mode (Switch Dark)', 'ಬೆಳಕು ಮೋಡ್ (ಕತ್ತಲೆಗೆ ಬದಲಿಸಿ)')
                    : tr(lang, 'Dark Mode (Switch Light)', 'ಕತ್ತಲೆ ಮೋಡ್ (ಬೆಳಕಿಗೆ ಬದಲಿಸಿ)')}
                </button>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span>{tr(lang, 'Reading Text Size', 'ಓದುವ ಪಠ್ಯದ ಗಾತ್ರ')}</span>
                <button
                  onClick={onToggleTextScale}
                  className="px-3 py-1.5 rounded-lg border border-stone-300 dark:border-[#2A4237] font-medium whitespace-nowrap"
                >
                  {textScale === 'normal'
                    ? tr(lang, 'Standard (Switch Large)', 'ಸಾಮಾನ್ಯ (ದೊಡ್ಡದಕ್ಕೆ ಬದಲಿಸಿ)')
                    : tr(lang, 'Large (Switch Standard)', 'ದೊಡ್ಡದು (ಸಾಮಾನ್ಯಕ್ಕೆ ಬದಲಿಸಿ)')}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Saved Places, Festivals, Routes, Recently Viewed, Contributions */}
        <div className="lg:col-span-7 space-y-6">
          <div className="p-6 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] space-y-4">
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4 text-[#9A3412] dark:text-[#D97757]" />
              <h3 className="font-display text-2xl font-semibold">
                {tr(lang, `Saved Heritage Places (${favPlaces.length})`, `ಉಳಿಸಿದ ಪರಂಪರೆ ತಾಣಗಳು (${favPlaces.length})`)}
              </h3>
            </div>
            {favPlaces.length === 0 ? (
              <p className="text-xs text-stone-500 dark:text-stone-400">
                {tr(
                  lang,
                  'No heritage sites saved yet. Click the heart icon on any place to save it for reading or trip planning.',
                  'ಯಾವುದೇ ಪರಂಪರೆಯ ತಾಣವನ್ನು ಇನ್ನೂ ಉಳಿಸಲಾಗಿಲ್ಲ. ನಂತರ ಓದಲು ಅಥವಾ ಪ್ರವಾಸ ಯೋಜನೆಗೆ ಹೃದಯದ ಐಕಾನ್ ಒತ್ತಿ ಉಳಿಸಿ.',
                )}
              </p>
            ) : (
              <div className="divide-y divide-stone-200/70 dark:divide-[#24382F]">
                {favPlaces.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => onSelectPlace(p.id)}
                    className="w-full py-3 flex items-center justify-between text-left hover:text-[#143628] dark:hover:text-white"
                  >
                    <div>
                      <p className="text-sm font-semibold">{p.name}</p>
                      <p className="text-xs text-stone-500">
                        {lang === 'kn' ? DISTRICT_KN[p.district] ?? p.district : p.district} ·{' '}
                        {lang === 'kn' ? CATEGORY_KN[p.category] ?? p.category : p.category}
                      </p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-stone-400" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] space-y-3">
              <h3 className="font-display text-2xl font-semibold">
                {tr(lang, `Favourite Festivals (${favFests.length})`, `ಮೆಚ್ಚಿನ ಹಬ್ಬಗಳು (${favFests.length})`)}
              </h3>
              {favFests.length === 0 ? (
                <p className="text-xs text-stone-500">{tr(lang, 'None saved yet.', 'ಯಾವುದನ್ನೂ ಇನ್ನೂ ಉಳಿಸಿಲ್ಲ.')}</p>
              ) : (
                <ul className="space-y-2 text-xs">
                  {favFests.map((f) => (
                    <li key={f.id} className="pb-2 border-b border-stone-200/70 dark:border-[#24382F] last:border-0">
                      <p className="font-semibold">{f.name}</p>
                      <p className="text-stone-500">{f.monthWindow}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="p-5 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] space-y-3">
              <div className="flex items-center gap-2">
                <Route className="w-4 h-4 text-[#143628] dark:text-[#7CC49E]" />
                <h3 className="font-display text-2xl font-semibold">
                  {tr(lang, 'Saved Map Routes', 'ಉಳಿಸಿದ ನಕ್ಷೆ ಮಾರ್ಗಗಳು')}
                </h3>
              </div>
              <div className="space-y-2 text-xs">
                {CULTURAL_TRAILS.map((trailItem) => {
                  const saved = savedTrails.includes(trailItem.id);
                  const knTrail = TRAIL_KN_MAP[trailItem.id];
                  return (
                    <div
                      key={trailItem.id}
                      className="flex items-center justify-between gap-2 pb-2 border-b border-stone-200/70 dark:border-[#24382F] last:border-0"
                    >
                      <div>
                        <p className="font-semibold">
                          {lang === 'kn' && knTrail ? knTrail.name : trailItem.name}
                        </p>
                        <p className="text-stone-500">
                          {trailItem.distanceKm} km · {lang === 'kn' && knTrail ? knTrail.duration : trailItem.durationEstimate}
                        </p>
                      </div>
                      <button
                        onClick={() => onToggleSavedTrail(trailItem.id)}
                        className={`px-2.5 py-1 rounded border text-[11px] whitespace-nowrap shrink-0 ${
                          saved ? 'bg-[#143628] text-white border-[#143628]' : 'border-stone-300 dark:border-[#2A4237]'
                        }`}
                      >
                        {saved ? tr(lang, 'Saved', 'ಉಳಿಸಲಾಗಿದೆ') : tr(lang, 'Save', 'ಉಳಿಸಿ')}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Recently Viewed */}
          <div className="p-5 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] space-y-3">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-stone-500" />
              <h3 className="font-display text-2xl font-semibold">
                {tr(lang, 'Recently Viewed Places', 'ಇತ್ತೀಚೆಗೆ ನೋಡಿದ ತಾಣಗಳು')}
              </h3>
            </div>
            {recentPlaces.length === 0 ? (
              <p className="text-xs text-stone-500">
                {tr(lang, 'Explore any heritage site to record your reading trail.', 'ನಿಮ್ಮ ಭೇಟಿಯ ದಾಖಲೆಗಾಗಿ ಯಾವುದೇ ಪರಂಪರೆಯ ತಾಣವನ್ನು ಅನ್ವೇಷಿಸಿ.')}
              </p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {recentPlaces.map((rp) => (
                  <button
                    key={rp.id}
                    onClick={() => onSelectPlace(rp.id)}
                    className="px-3 py-1.5 rounded-lg border border-stone-200 dark:border-[#2A4237] text-xs hover:bg-stone-100 dark:hover:bg-[#1D2F27]"
                  >
                    {rp.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Contribution History */}
          <div className="p-5 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] space-y-3">
            <h3 className="font-display text-2xl font-semibold">
              {tr(lang, `Personal Contribution History (${userContributions.length})`, `ವೈಯಕ್ತಿಕ ಕೊಡುಗೆಗಳ ಇತಿಹಾಸ (${userContributions.length})`)}
            </h3>
            {userContributions.length === 0 ? (
              <p className="text-xs text-stone-500">
                {tr(
                  lang,
                  'Submissions sent from the Community Contribution Portal will appear here with review status.',
                  'ಸಮುದಾಯ ಕೊಡುಗೆ ವೇದಿಕೆಯಿಂದ ಕಳುಹಿಸಿದ ಸಲ್ಲಿಕೆಗಳು ಪರಿಶೀಲನಾ ಸ್ಥಿತಿಯೊಂದಿಗೆ ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.',
                )}
              </p>
            ) : (
              <div className="divide-y divide-stone-200/70 dark:divide-[#24382F] text-xs">
                {userContributions.map((c) => (
                  <div key={c.id} className="py-2.5 flex items-center justify-between gap-4">
                    <div>
                      <p className="font-semibold">{c.title}</p>
                      <p className="text-stone-500">{c.type} · {c.placeName}</p>
                    </div>
                    <span className="font-medium capitalize text-[#9A3412] dark:text-[#D97757]">
                      {c.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

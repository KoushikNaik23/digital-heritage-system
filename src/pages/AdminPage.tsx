import React, { useEffect, useState } from 'react';
import {
  Shield,
  Check,
  X,
  Plus,
  Trash2,
  Database,
  AlertCircle,
  CheckCircle2,
  LogOut,
} from 'lucide-react';
import {
  ArchivePhotoItem,
  CommunityContribution,
  FestivalItem,
  HeritagePlace,
  LanguageCode,
  OralHistoryItem,
  TimelineEventItem,
  UserProfile,
} from '../types/heritage';
import { CATEGORY_KN, DISTRICT_KN, tr } from '../i18n/translations';

interface AdminPageProps {
  lang: LanguageCode;
  places: HeritagePlace[];
  festivals: FestivalItem[];
  archive: ArchivePhotoItem[];
  oralHistories: OralHistoryItem[];
  timeline: TimelineEventItem[];
  onRefreshCatalog: () => Promise<void>;
}

interface AdminStats {
  placesCount: number;
  festivalsCount: number;
  archiveCount: number;
  oralHistoriesCount: number;
  pendingContributions: number;
  approvedContributions: number;
  registeredUsers: number;
  openIssueReports: number;
}

export const AdminPage: React.FC<AdminPageProps> = ({
  lang,
  places,
  festivals,
  archive,
  oralHistories,
  timeline,
  onRefreshCatalog,
}) => {
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [adminConfigured, setAdminConfigured] = useState<boolean>(true);
  const [statusLoading, setStatusLoading] = useState(true);
  const [passcode, setPasscode] = useState('');
  const [confirmPasscode, setConfirmPasscode] = useState('');
  const [authError, setAuthError] = useState('');

  const [tab, setTab] = useState<'overview' | 'submissions' | 'places' | 'records' | 'schema'>('overview');
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [submissions, setSubmissions] = useState<CommunityContribution[]>([]);
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [issueReports, setIssueReports] = useState<
    { id: string; targetTitle: string; note: string; createdAt: string; status: string }[]
  >([]);
  const [actionMessage, setActionMessage] = useState('');

  // Add place form state
  const [newName, setNewName] = useState('');
  const [newDistrict, setNewDistrict] = useState<'Moodbidri' | 'Mangaluru'>('Moodbidri');
  const [newCategory, setNewCategory] = useState<HeritagePlace['category']>('Cultural Landmark');
  const [newSummary, setNewSummary] = useState('');
  const [newLat, setNewLat] = useState('13.069');
  const [newLng, setNewLng] = useState('74.994');
  const [newSource, setNewSource] = useState('');

  useEffect(() => {
    fetch('/api/admin/status')
      .then((r) => r.json())
      .then((d) => {
        setAdminConfigured(Boolean(d.adminConfigured));
      })
      .catch(() => {})
      .finally(() => setStatusLoading(false));
  }, []);

  const loadOverview = async (token: string) => {
    const res = await fetch('/api/admin/overview', {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      const data = await res.json();
      setStats(data.stats);
      setSubmissions(data.contributions || []);
      setUsers(data.users || []);
      setIssueReports(data.issueReports || []);
    }
  };

  const handleClaim = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (passcode.length < 8) {
      setAuthError(tr(lang, 'Passcode must be at least 8 characters.', 'ಪಾಸ್‌ಕೋಡ್ ಕನಿಷ್ಠ 8 ಅಕ್ಷರಗಳಿರಬೇಕು.'));
      return;
    }
    if (passcode !== confirmPasscode) {
      setAuthError(tr(lang, 'Passcodes do not match.', 'ಪಾಸ್‌ಕೋಡ್‌ಗಳು ಹೊಂದಾಣಿಕೆಯಾಗುತ್ತಿಲ್ಲ.'));
      return;
    }
    const res = await fetch('/api/admin/claim', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ passcode }),
    });
    const data = await res.json();
    if (!res.ok) {
      setAuthError(data.error || tr(lang, 'Could not claim admin access.', 'ಆಡಳಿತ ಪ್ರವೇಶ ಪಡೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.'));
    } else {
      setAdminToken(data.token);
      setAdminConfigured(true);
      await loadOverview(data.token);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    const res = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ passcode }),
    });
    const data = await res.json();
    if (!res.ok) {
      setAuthError(data.error || tr(lang, 'Authentication failed.', 'ದೃಢೀಕರಣ ವಿಫಲವಾಗಿದೆ.'));
    } else {
      setAdminToken(data.token);
      await loadOverview(data.token);
    }
  };

  const handleModerate = async (id: string, status: 'approved' | 'rejected') => {
    if (!adminToken) return;
    const res = await fetch(`/api/admin/contributions/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({
        status,
        reviewNote: status === 'approved' ? 'Verified and published by curator.' : 'Insufficient source verification.',
      }),
    });
    if (res.ok) {
      setActionMessage(
        status === 'approved'
          ? tr(lang, 'Submission marked as approved.', 'ಸಲ್ಲಿಕೆಯನ್ನು ಅನುಮೋದಿಸಲಾಗಿದೆ.')
          : tr(lang, 'Submission marked as rejected.', 'ಸಲ್ಲಿಕೆಯನ್ನು ತಿರಸ್ಕರಿಸಲಾಗಿದೆ.'),
      );
      await loadOverview(adminToken);
      await onRefreshCatalog();
    }
  };

  const handleAddPlace = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminToken) return;
    const res = await fetch('/api/admin/places', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({
        name: newName,
        district: newDistrict,
        category: newCategory,
        summary: newSummary,
        lat: Number(newLat),
        lng: Number(newLng),
        source: newSource,
      }),
    });
    if (res.ok) {
      setNewName('');
      setNewSummary('');
      setNewSource('');
      setActionMessage(tr(lang, 'Heritage place added to verified catalog.', 'ಪರಂಪರೆ ತಾಣವನ್ನು ದೃಢೀಕೃತ ಪಟ್ಟಿಗೆ ಸೇರಿಸಲಾಗಿದೆ.'));
      await onRefreshCatalog();
      await loadOverview(adminToken);
    }
  };

  const handleDeletePlace = async (id: string) => {
    if (!adminToken) return;
    const res = await fetch(`/api/admin/places/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    if (res.ok) {
      setActionMessage(tr(lang, 'Heritage place removed.', 'ಪರಂಪರೆ ತಾಣವನ್ನು ತೆಗೆದುಹಾಕಲಾಗಿದೆ.'));
      await onRefreshCatalog();
      await loadOverview(adminToken);
    }
  };

  if (statusLoading) {
    return (
      <div className="max-w-lg mx-auto py-20 text-center text-sm text-stone-500">
        {tr(lang, 'Checking curator console status...', 'ಸಂಗ್ರಾಹಕ ಕನ್ಸೋಲ್ ಸ್ಥಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...')}
      </div>
    );
  }

  if (!adminToken) {
    return (
      <div className="max-w-md mx-auto px-4 py-14">
        <div className="p-7 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] space-y-5">
          <div className="flex items-center gap-2.5 text-[#143628] dark:text-[#7CC49E]">
            <Shield className="w-5 h-5" />
            <h1 className="font-display text-3xl font-semibold text-[#1C1917] dark:text-white">
              {adminConfigured
                ? tr(lang, 'Curator Admin Sign In', 'ಸಂಗ್ರಾಹಕ ಆಡಳಿತ ಲಾಗಿನ್')
                : tr(lang, 'First-Run Curator Setup', 'ಮೊದಲ ಬಾರಿಯ ಸಂಗ್ರಾಹಕ ಸೆಟಪ್')}
            </h1>
          </div>

          <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
            {adminConfigured
              ? tr(
                  lang,
                  'Enter the server-configured curator passcode to review community submissions and manage verified heritage records.',
                  'ಸಮುದಾಯ ಸಲ್ಲಿಕೆಗಳನ್ನು ಪರಿಶೀಲಿಸಲು ಮತ್ತು ದೃಢೀಕೃತ ಪರಂಪರೆ ದಾಖಲೆಗಳನ್ನು ನಿರ್ವಹಿಸಲು ಸಂಗ್ರಾಹಕ ಪಾಸ್‌ಕೋಡ್ ನಮೂದಿಸಿ.',
                )
              : tr(
                  lang,
                  'No ADMIN_PASSCODE secret is set yet. Claim curator access by setting a passcode (minimum 8 characters) for this session, or set ADMIN_PASSCODE in Settings > Secrets.',
                  'ಇನ್ನೂ ಯಾವುದೇ ADMIN_PASSCODE ಹೊಂದಿಸಲಾಗಿಲ್ಲ. ಈ ಸೆಷನ್‌ಗಾಗಿ ಕನಿಷ್ಠ 8 ಅಕ್ಷರಗಳ ಪಾಸ್‌ಕೋಡ್ ರಚಿಸಿ ಅಥವಾ Settings > Secrets ನಲ್ಲಿ ADMIN_PASSCODE ಹೊಂದಿಸಿ.',
                )}
          </p>

          {authError && (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-red-50 dark:bg-red-950/40 text-red-800 dark:text-red-200 text-xs border border-red-200 dark:border-red-900">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{authError}</span>
            </div>
          )}

          {!adminConfigured ? (
            <form onSubmit={handleClaim} className="space-y-4">
              <div>
                <label className="block text-xs font-medium mb-1">
                  {tr(lang, 'Choose Curator Passcode', 'ಸಂಗ್ರಾಹಕ ಪಾಸ್‌ಕೋಡ್ ಆಯ್ಕೆಮಾಡಿ')}
                </label>
                <input
                  type="password"
                  required
                  minLength={8}
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg border border-stone-300 dark:border-[#2A4237] bg-white dark:bg-[#0E1713] text-sm outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">
                  {tr(lang, 'Confirm Passcode', 'ಪಾಸ್‌ಕೋಡ್ ದೃಢೀಕರಿಸಿ')}
                </label>
                <input
                  type="password"
                  required
                  minLength={8}
                  value={confirmPasscode}
                  onChange={(e) => setConfirmPasscode(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg border border-stone-300 dark:border-[#2A4237] bg-white dark:bg-[#0E1713] text-sm outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-[#143628] hover:bg-[#1B4332] text-white text-sm font-medium"
              >
                {tr(lang, 'Claim & Open Curator Console', 'ಸಂಗ್ರಾಹಕ ಕನ್ಸೋಲ್ ತೆರೆಯಿರಿ')}
              </button>
            </form>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-medium mb-1">
                  {tr(lang, 'Curator Passcode', 'ಸಂಗ್ರಾಹಕ ಪಾಸ್‌ಕೋಡ್')}
                </label>
                <input
                  type="password"
                  required
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg border border-stone-300 dark:border-[#2A4237] bg-white dark:bg-[#0E1713] text-sm outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-[#143628] hover:bg-[#1B4332] text-white text-sm font-medium"
              >
                {tr(lang, 'Sign In to Dashboard', 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಲಾಗಿನ್ ಆಗಿ')}
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  const chartBars = [
    { label: tr(lang, 'Places', 'ತಾಣಗಳು'), value: places.length },
    { label: tr(lang, 'Festivals', 'ಹಬ್ಬಗಳು'), value: festivals.length },
    { label: tr(lang, 'Archive', 'ಸಂಗ್ರಹ'), value: archive.length },
    { label: tr(lang, 'Oral', 'ಮೌಖಿಕ'), value: oralHistories.length },
    { label: tr(lang, 'Timeline', 'ಕಾಲಾನುಕ್ರಮಣಿಕೆ'), value: timeline.length },
  ];
  const maxBar = Math.max(...chartBars.map((b) => b.value), 1);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 dark:border-[#24382F] pb-5">
        <div>
          <p className="text-xs uppercase tracking-widest text-[#9A3412] dark:text-[#D97757] font-medium">
            {tr(lang, 'Curator Management Workspace', 'ಸಂಗ್ರಾಹಕ ನಿರ್ವಹಣಾ ಕಾರ್ಯಕ್ಷೇತ್ರ')}
          </p>
          <h1 className="font-display text-4xl font-semibold mt-1">
            {tr(lang, 'Admin Dashboard', 'ಆಡಳಿತ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್')}
          </h1>
        </div>
        <button
          onClick={() => {
            setAdminToken(null);
            setPasscode('');
          }}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-stone-300 dark:border-[#2A4237] text-xs font-medium self-start whitespace-nowrap"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>{tr(lang, 'Lock Console', 'ಕನ್ಸೋಲ್ ಲಾಕ್ ಮಾಡಿ')}</span>
        </button>
      </div>

      {actionMessage && (
        <div className="flex items-center justify-between p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 text-xs border border-emerald-200 dark:border-emerald-900">
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            {actionMessage}
          </span>
          <button onClick={() => setActionMessage('')} className="underline">
            {tr(lang, 'Dismiss', 'ಮುಚ್ಚಿ')}
          </button>
        </div>
      )}

      {/* Sidebar + Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside className="lg:col-span-3 p-3 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] space-y-1">
          {[
            { id: 'overview', label: tr(lang, 'Overview Statistics', 'ಅವಲೋಕನ ಅಂಕಿಅಂಶಗಳು') },
            {
              id: 'submissions',
              label: `${tr(lang, 'Moderation Queue', 'ಪರಿಶೀಲನಾ ಸರದಿ')} (${stats?.pendingContributions ?? 0})`,
            },
            { id: 'places', label: tr(lang, 'Heritage Places CRUD', 'ಪರಂಪರೆ ತಾಣಗಳ ನಿರ್ವಹಣೆ') },
            { id: 'records', label: tr(lang, 'Reports, Users & Sources', 'ವರದಿಗಳು, ಬಳಕೆದಾರರು ಮತ್ತು ಆಕರಗಳು') },
            { id: 'schema', label: tr(lang, 'Flask & SQLite Blueprint', 'Flask ಮತ್ತು SQLite ವಿನ್ಯಾಸ') },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setTab(item.id as typeof tab)}
              className={`w-full text-left px-3.5 py-2.5 rounded-lg text-xs font-medium transition-colors ${
                tab === item.id
                  ? 'bg-[#143628] text-white dark:bg-[#2D6A4F]'
                  : 'hover:bg-stone-100 dark:hover:bg-[#1D2F27]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </aside>

        <div className="lg:col-span-9 space-y-6">
          {tab === 'overview' && (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="p-4 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F]">
                  <p className="text-xs text-stone-500">{tr(lang, 'Heritage Places', 'ಪರಂಪರೆ ತಾಣಗಳು')}</p>
                  <p className="font-display text-3xl font-semibold tabular-nums mt-1">
                    {stats?.placesCount ?? places.length}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F]">
                  <p className="text-xs text-stone-500">{tr(lang, 'Pending Reviews', 'ಬಾಕಿ ಪರಿಶೀಲನೆಗಳು')}</p>
                  <p className="font-display text-3xl font-semibold tabular-nums mt-1 text-[#9A3412] dark:text-[#D97757]">
                    {stats?.pendingContributions ?? 0}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F]">
                  <p className="text-xs text-stone-500">{tr(lang, 'Registered Users', 'ನೋಂದಾಯಿತ ಬಳಕೆದಾರರು')}</p>
                  <p className="font-display text-3xl font-semibold tabular-nums mt-1">
                    {stats?.registeredUsers ?? 0}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F]">
                  <p className="text-xs text-stone-500">{tr(lang, 'Open Info Reports', 'ತೆರೆದ ವರದಿಗಳು')}</p>
                  <p className="font-display text-3xl font-semibold tabular-nums mt-1">
                    {stats?.openIssueReports ?? 0}
                  </p>
                </div>
              </div>

              {/* Clean SVG Collection Coverage Chart */}
              <div className="p-6 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] space-y-4">
                <h2 className="font-display text-2xl font-semibold">
                  {tr(lang, 'Collection Record Distribution', 'ಸಂಗ್ರಹ ದಾಖಲೆಗಳ ಹಂಚಿಕೆ')}
                </h2>
                <div className="space-y-3">
                  {chartBars.map((bar) => (
                    <div key={bar.label} className="flex items-center gap-4 text-xs">
                      <span className="w-28 text-stone-600 dark:text-stone-300">{bar.label}</span>
                      <div className="flex-1 h-3 rounded bg-stone-200 dark:bg-[#0E1713] overflow-hidden">
                        <div
                          className="h-full bg-[#143628] dark:bg-[#6EB28D]"
                          style={{ width: `${(bar.value / maxBar) * 100}%` }}
                        />
                      </div>
                      <span className="w-10 text-right font-mono-tabular">{bar.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {tab === 'submissions' && (
            <div className="p-6 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] space-y-4">
              <h2 className="font-display text-2xl font-semibold">
                {tr(lang, `Community Submission Moderation (${submissions.length})`, `ಸಮುದಾಯ ಸಲ್ಲಿಕೆಗಳ ಪರಿಶೀಲನೆ (${submissions.length})`)}
              </h2>
              <div className="divide-y divide-stone-200 dark:divide-[#24382F]">
                {submissions.map((sub) => (
                  <div key={sub.id} className="py-4 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-xs text-stone-500">
                          {sub.type} · {sub.placeName} · {sub.yearOrDate}
                        </p>
                        <h3 className="font-display text-xl font-semibold">{sub.title}</h3>
                      </div>
                      <span className="text-xs font-semibold uppercase text-[#9A3412] dark:text-[#D97757]">
                        {sub.status}
                      </span>
                    </div>
                    <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                      {sub.description}
                    </p>
                    <p className="text-[11px] text-stone-500">
                      {tr(lang, 'Contributor:', 'ಕೊಡುಗೆದಾರರು:')} {sub.contributorName} · {tr(lang, 'Source:', 'ಮೂಲ:')} {sub.sourceCitation} ·{' '}
                      {tr(lang, 'Copyright confirmed:', 'ಹಕ್ಕುಸ್ವಾಮ್ಯ ದೃಢೀಕೃತ:')}{' '}
                      {sub.copyrightConfirmed ? tr(lang, 'Yes', 'ಹೌದು') : tr(lang, 'No', 'ಇಲ್ಲ')}
                    </p>
                    <div className="flex items-center gap-2 pt-1">
                      <button
                        onClick={() => handleModerate(sub.id, 'approved')}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-[#143628] text-white text-xs font-medium"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>{tr(lang, 'Approve', 'ಅನುಮೋದಿಸಿ')}</span>
                      </button>
                      <button
                        onClick={() => handleModerate(sub.id, 'rejected')}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded border border-red-300 text-red-700 dark:text-red-300 text-xs font-medium"
                      >
                        <X className="w-3.5 h-3.5" />
                        <span>{tr(lang, 'Reject', 'ತಿರಸ್ಕರಿಸಿ')}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'places' && (
            <div className="space-y-6">
              <form
                onSubmit={handleAddPlace}
                className="p-6 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] space-y-4"
              >
                <h2 className="font-display text-2xl font-semibold">
                  {tr(lang, 'Add Verified Heritage Place', 'ದೃಢೀಕೃತ ಪರಂಪರೆ ತಾಣವನ್ನು ಸೇರಿಸಿ')}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    required
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder={tr(lang, 'Monument name', 'ಸ್ಮಾರಕದ ಹೆಸರು')}
                    className="px-3 py-2 rounded-lg border border-stone-300 dark:border-[#2A4237] bg-white dark:bg-[#0E1713] text-xs"
                  />
                  <select
                    value={newDistrict}
                    onChange={(e) => setNewDistrict(e.target.value as 'Moodbidri' | 'Mangaluru')}
                    className="px-3 py-2 rounded-lg border border-stone-300 dark:border-[#2A4237] bg-white dark:bg-[#0E1713] text-xs"
                  >
                    <option value="Moodbidri">{lang === 'kn' ? DISTRICT_KN.Moodbidri : 'Moodbidri'}</option>
                    <option value="Mangaluru">{lang === 'kn' ? DISTRICT_KN.Mangaluru : 'Mangaluru'}</option>
                  </select>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as HeritagePlace['category'])}
                    className="px-3 py-2 rounded-lg border border-stone-300 dark:border-[#2A4237] bg-white dark:bg-[#0E1713] text-xs"
                  >
                    {(
                      [
                        'Temple',
                        'Jain Basadi',
                        'Monument',
                        'Well & Tank',
                        'Lake',
                        'Fairground & Gathering',
                        'Church',
                        'Mosque',
                        'Fort',
                        'Museum',
                        'Historic Port',
                        'Cultural Landmark',
                      ] as const
                    ).map((c) => (
                      <option key={c} value={c}>
                        {lang === 'kn' ? CATEGORY_KN[c] ?? c : c}
                      </option>
                    ))}
                  </select>
                </div>
                <textarea
                  rows={2}
                  required
                  value={newSummary}
                  onChange={(e) => setNewSummary(e.target.value)}
                  placeholder={tr(lang, 'Verified summary description', 'ದೃಢೀಕೃತ ಸಾರಾಂಶ ವಿವರಣೆ')}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 dark:border-[#2A4237] bg-white dark:bg-[#0E1713] text-xs"
                />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    required
                    value={newLat}
                    onChange={(e) => setNewLat(e.target.value)}
                    placeholder={tr(lang, 'Latitude', 'ಅಕ್ಷಾಂಶ')}
                    className="px-3 py-2 rounded-lg border border-stone-300 dark:border-[#2A4237] bg-white dark:bg-[#0E1713] text-xs font-mono-tabular"
                  />
                  <input
                    type="text"
                    required
                    value={newLng}
                    onChange={(e) => setNewLng(e.target.value)}
                    placeholder={tr(lang, 'Longitude', 'ರೇಖಾಂಶ')}
                    className="px-3 py-2 rounded-lg border border-stone-300 dark:border-[#2A4237] bg-white dark:bg-[#0E1713] text-xs font-mono-tabular"
                  />
                  <input
                    type="text"
                    required
                    value={newSource}
                    onChange={(e) => setNewSource(e.target.value)}
                    placeholder={tr(lang, 'Source citation', 'ಆಕರ ಉಲ್ಲೇಖ')}
                    className="px-3 py-2 rounded-lg border border-stone-300 dark:border-[#2A4237] bg-white dark:bg-[#0E1713] text-xs"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#143628] text-white text-xs font-medium"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{tr(lang, 'Add Place', 'ತಾಣ ಸೇರಿಸಿ')}</span>
                </button>
              </form>

              <div className="p-6 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-stone-200 dark:border-[#24382F] text-stone-500">
                    <tr>
                      <th className="py-2 pr-4">{tr(lang, 'Accession', 'ಸಂಗ್ರಹ ಸಂಖ್ಯೆ')}</th>
                      <th className="py-2 pr-4">{tr(lang, 'Place Name', 'ತಾಣದ ಹೆಸರು')}</th>
                      <th className="py-2 pr-4">{tr(lang, 'District', 'ಪ್ರದೇಶ')}</th>
                      <th className="py-2 pr-4">{tr(lang, 'Category', 'ವರ್ಗ')}</th>
                      <th className="py-2 text-right">{tr(lang, 'Actions', 'ಕ್ರಿಯೆಗಳು')}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200/70 dark:divide-[#24382F]">
                    {places.map((p) => (
                      <tr key={p.id}>
                        <td className="py-2.5 pr-4 font-mono-tabular">{p.accessionNumber}</td>
                        <td className="py-2.5 pr-4 font-medium">{p.name}</td>
                        <td className="py-2.5 pr-4">{lang === 'kn' ? DISTRICT_KN[p.district] ?? p.district : p.district}</td>
                        <td className="py-2.5 pr-4">{lang === 'kn' ? CATEGORY_KN[p.category] ?? p.category : p.category}</td>
                        <td className="py-2.5 text-right">
                          <button
                            onClick={() => handleDeletePlace(p.id)}
                            aria-label={`${tr(lang, 'Delete', 'ಅಳಿಸಿ')} ${p.name}`}
                            className="p-1.5 rounded text-red-700 dark:text-red-300 hover:bg-red-50 dark:hover:bg-red-950/30"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tab === 'records' && (
            <div className="space-y-6">
              <div className="p-6 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] space-y-3">
                <h2 className="font-display text-2xl font-semibold">
                  {tr(lang, `Correction Reports (${issueReports.length})`, `ತಿದ್ದುಪಡಿ ವರದಿಗಳು (${issueReports.length})`)}
                </h2>
                {issueReports.length === 0 ? (
                  <p className="text-xs text-stone-500">
                    {tr(lang, 'No correction reports submitted yet.', 'ಯಾವುದೇ ತಿದ್ದುಪಡಿ ವರದಿಗಳು ಇನ್ನೂ ಸಲ್ಲಿಕೆಯಾಗಿಲ್ಲ.')}
                  </p>
                ) : (
                  <div className="divide-y divide-stone-200 dark:divide-[#24382F] text-xs">
                    {issueReports.map((r) => (
                      <div key={r.id} className="py-3">
                        <p className="font-semibold">{r.targetTitle}</p>
                        <p className="text-stone-600 dark:text-stone-300 mt-0.5">{r.note}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="p-6 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] space-y-3">
                <h2 className="font-display text-2xl font-semibold">
                  {tr(lang, `Registered Visitor Accounts (${users.length})`, `ನೋಂದಾಯಿತ ಸಂದರ್ಶಕರ ಖಾತೆಗಳು (${users.length})`)}
                </h2>
                {users.length === 0 ? (
                  <p className="text-xs text-stone-500">
                    {tr(lang, 'No accounts registered in this session yet.', 'ಈ ಸೆಷನ್‌ನಲ್ಲಿ ಇನ್ನೂ ಯಾವುದೇ ಖಾತೆ ನೋಂದಣಿಯಾಗಿಲ್ಲ.')}
                  </p>
                ) : (
                  <div className="divide-y divide-stone-200 dark:divide-[#24382F] text-xs">
                    {users.map((u) => (
                      <div key={u.id} className="py-2.5 flex justify-between">
                        <span>{u.name} ({u.email})</span>
                        <span className="font-mono-tabular text-stone-500">
                          {u.favourites.length} {tr(lang, 'saved', 'ಉಳಿಸಲಾಗಿದೆ')}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {tab === 'schema' && (
            <div className="p-6 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] space-y-4">
              <div className="flex items-center gap-2">
                <Database className="w-4 h-4 text-[#143628] dark:text-[#7CC49E]" />
                <h2 className="font-display text-2xl font-semibold">
                  {tr(lang, 'SQLite & Flask API Compatibility Schema', 'SQLite ಮತ್ತು Flask API ಹೊಂದಾಣಿಕೆ ಸ್ಕೀಮಾ')}
                </h2>
              </div>
              <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                {tr(
                  lang,
                  'Current REST API endpoints (`/api/catalog`, `/api/contributions`, `/api/auth/*`, `/api/admin/*`, `/api/heritage-guide`) map 1:1 to a SQLite & Python Flask backend schema for long-term archival deployment.',
                  'ಪ್ರಸ್ತುತ REST API ಎಂಡ್‌ಪಾಯಿಂಟ್‌ಗಳು ದೀರ್ಘಕಾಲೀನ ಸಂಗ್ರಹ ನಿಯೋಜನೆಗಾಗಿ SQLite ಮತ್ತು Python Flask ಬ್ಯಾಕೆಂಡ್ ಸ್ಕೀಮಾಗೆ 1:1 ಹೊಂದಿಕೊಳ್ಳುತ್ತವೆ.',
                )}
              </p>
              <pre className="p-4 rounded-lg bg-[#0E1713] text-stone-200 text-xs font-mono-tabular overflow-x-auto leading-relaxed">
{`CREATE TABLE heritage_places (
  id TEXT PRIMARY KEY,
  accession_number TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  name_kn TEXT,
  district TEXT CHECK(district IN ('Moodbidri', 'Mangaluru')),
  category TEXT NOT NULL,
  latitude REAL NOT NULL,
  longitude REAL NOT NULL,
  established TEXT,
  sources_json TEXT NOT NULL
);

CREATE TABLE community_contributions (
  id TEXT PRIMARY KEY,
  type TEXT NOT NULL,
  title TEXT NOT NULL,
  place_name TEXT NOT NULL,
  source_citation TEXT NOT NULL,
  copyright_confirmed INTEGER NOT NULL,
  status TEXT DEFAULT 'pending' CHECK(status IN ('pending', 'approved', 'rejected')),
  created_at TEXT NOT NULL
);`}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

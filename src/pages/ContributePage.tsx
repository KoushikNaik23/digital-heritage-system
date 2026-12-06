import React, { useState } from 'react';
import {
  Upload,
  CheckCircle2,
  AlertCircle,
  Eye,
  Clock,
  FileText,
} from 'lucide-react';
import { CommunityContribution, LanguageCode, UserProfile } from '../types/heritage';
import { tr } from '../i18n/translations';

interface ContributePageProps {
  lang: LanguageCode;
  user: UserProfile | null;
  onSubmitted: (contribution: CommunityContribution) => void;
}

const CONTRIB_TYPE_KN: Record<CommunityContribution['type'], string> = {
  'Historical Photograph': 'ಐತಿಹಾಸಿಕ ಛಾಯಾಚಿತ್ರ',
  'Old Document': 'ಹಳೆಯ ದಾಖಲೆ',
  'Oral History': 'ಮೌಖಿಕ ಇತಿಹಾಸ',
  'Local Story': 'ಸ್ಥಳೀಯ ಕಥೆ',
  'Festival Information': 'ಹಬ್ಬದ ಮಾಹಿತಿ',
  'Heritage Place Information': 'ಪರಂಪರೆ ತಾಣದ ಮಾಹಿತಿ',
  'Traditional Song': 'ಸಾಂಪ್ರದಾಯಿಕ ಹಾಡು',
  'Cultural Video': 'ಸಾಂಸ್ಕೃತಿಕ ವೀಡಿಯೊ',
};

const CONTRIB_CAT_OPTIONS: { value: string; kn: string }[] = [
  { value: 'Architecture & Monuments', kn: 'ವಾಸ್ತುಶಿಲ್ಪ ಮತ್ತು ಸ್ಮಾರಕಗಳು' },
  { value: 'Maritime & Trade', kn: 'ಕಡಲ ಮತ್ತು ವ್ಯಾಪಾರ' },
  { value: 'Festivals & Rituals', kn: 'ಹಬ್ಬಗಳು ಮತ್ತು ಆಚರಣೆಗಳು' },
  { value: 'Oral History & Family Memory', kn: 'ಮೌಖಿಕ ಇತಿಹಾಸ ಮತ್ತು ಕುಟುಂಬ ನೆನಪು' },
  { value: 'Folk Song / Performing Art', kn: 'ಜಾನಪದ ಹಾಡು / ಪ್ರದರ್ಶನ ಕಲೆ' },
];

export const ContributePage: React.FC<ContributePageProps> = ({ lang, user, onSubmitted }) => {
  const [type, setType] = useState<CommunityContribution['type']>('Historical Photograph');
  const [title, setTitle] = useState('');
  const [placeName, setPlaceName] = useState('Moodbidri');
  const [category, setCategory] = useState('Architecture & Monuments');
  const [yearOrDate, setYearOrDate] = useState('');
  const [sourceCitation, setSourceCitation] = useState('');
  const [description, setDescription] = useState('');
  const [contributorName, setContributorName] = useState(user?.name || '');
  const [contributorEmail, setContributorEmail] = useState(user?.email || '');
  const [copyrightConfirmed, setCopyrightConfirmed] = useState(false);

  const [attachmentName, setAttachmentName] = useState('');
  const [attachmentPreviewData, setAttachmentPreviewData] = useState<string | undefined>(undefined);
  const [uploadProgress, setUploadProgress] = useState<number>(0);

  const [showPreview, setShowPreview] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState<CommunityContribution | null>(null);

  const contributionTypes: CommunityContribution['type'][] = [
    'Historical Photograph',
    'Old Document',
    'Oral History',
    'Local Story',
    'Festival Information',
    'Heritage Place Information',
    'Traditional Song',
    'Cultural Video',
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1_800_000) {
      setError(tr(lang, 'Please select a file smaller than 1.8 MB.', 'ದಯವಿಟ್ಟು 1.8 MB ಗಿಂತ ಚಿಕ್ಕ ಫೈಲ್ ಆಯ್ಕೆಮಾಡಿ.'));
      return;
    }
    setError('');
    setAttachmentName(file.name);
    setUploadProgress(25);

    const reader = new FileReader();
    reader.onprogress = (ev) => {
      if (ev.lengthComputable) {
        setUploadProgress(Math.round((ev.loaded / ev.total) * 90));
      }
    };
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : undefined;
      if (result && result.startsWith('data:image/')) {
        setAttachmentPreviewData(result);
      } else {
        setAttachmentPreviewData(undefined);
      }
      setUploadProgress(100);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!copyrightConfirmed) {
      setError(
        tr(
          lang,
          'Please confirm copyright ownership or archival permission before submitting.',
          'ಸಲ್ಲಿಸುವ ಮೊದಲು ದಯವಿಟ್ಟು ಹಕ್ಕುಸ್ವಾಮ್ಯ ಅಥವಾ ಸಂಗ್ರಹ ಅನುಮತಿಯನ್ನು ದೃಢೀಕರಿಸಿ.',
        ),
      );
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/contributions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type,
          title,
          placeName,
          category,
          yearOrDate: yearOrDate || 'Date unknown',
          sourceCitation,
          description,
          contributorName,
          contributorEmail,
          copyrightConfirmed,
          attachmentName,
          attachmentPreviewData,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || tr(lang, 'Submission validation failed.', 'ಸಲ್ಲಿಕೆ ಪರಿಶೀಲನೆ ವಿಫಲವಾಗಿದೆ.'));
      } else {
        setSubmittedRecord(data.contribution);
        onSubmitted(data.contribution);
      }
    } catch {
      setError(tr(lang, 'Network error submitting contribution.', 'ಕೊಡುಗೆ ಸಲ್ಲಿಸುವಾಗ ನೆಟ್‌ವರ್ಕ್ ದೋಷ.'));
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedRecord) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="p-8 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] space-y-5 text-center">
          <CheckCircle2 className="w-12 h-12 text-[#143628] dark:text-[#7CC49E] mx-auto" />
          <h1 className="font-display text-3xl sm:text-4xl font-semibold">
            {tr(lang, 'Contribution Submitted for Review', 'ಕೊಡುಗೆಯನ್ನು ಪರಿಶೀಲನೆಗಾಗಿ ಸಲ್ಲಿಸಲಾಗಿದೆ')}
          </h1>
          <p className="text-sm text-stone-600 dark:text-stone-300 max-w-lg mx-auto leading-relaxed">
            {tr(lang, 'Thank you,', 'ಧನ್ಯವಾದಗಳು,')}{' '}
            <strong>{submittedRecord.contributorName}</strong>.{' '}
            {tr(lang, 'Your submission', 'ನಿಮ್ಮ ಸಲ್ಲಿಕೆ')}{' '}
            <strong>“{submittedRecord.title}”</strong>{' '}
            {tr(lang, 'is currently queued with status', 'ಪ್ರಸ್ತುತ ಈ ಸ್ಥಿತಿಯಲ್ಲಿದೆ:')}{' '}
            <span className="font-semibold text-[#9A3412] dark:text-[#D97757]">
              {tr(lang, 'Pending Curator Approval', 'ಸಂಗ್ರಾಹಕರ ಅನುಮೋದನೆ ಬಾಕಿ ಇದೆ')}
            </span>
            .{' '}
            {tr(
              lang,
              'All community materials undergo provenance and copyright checks before public release.',
              'ಎಲ್ಲಾ ಸಮುದಾಯದ ದಾಖಲೆಗಳು ಸಾರ್ವಜನಿಕ ಪ್ರದರ್ಶನದ ಮೊದಲು ಮೂಲ ಮತ್ತು ಹಕ್ಕುಸ್ವಾಮ್ಯ ಪರಿಶೀಲನೆಗೆ ಒಳಗಾಗುತ್ತವೆ.',
            )}
          </p>
          <div className="p-4 rounded-lg bg-[#F7F4EE] dark:bg-[#0E1713] border border-stone-200 dark:border-[#24382F] text-left text-xs space-y-1 max-w-md mx-auto">
            <p className="flex items-center gap-1.5 font-medium">
              <Clock className="w-3.5 h-3.5 text-[#9A3412]" />
              <span>
                {tr(lang, 'Submission ID:', 'ಸಲ್ಲಿಕೆ ಸಂಖ್ಯೆ:')}{' '}
                <span className="font-mono-tabular">{submittedRecord.id}</span>
              </span>
            </p>
            <p>
              {tr(lang, 'Type:', 'ಪ್ರಕಾರ:')}{' '}
              {lang === 'kn' ? CONTRIB_TYPE_KN[submittedRecord.type] ?? submittedRecord.type : submittedRecord.type} ·{' '}
              {tr(lang, 'Location:', 'ಸ್ಥಳ:')} {submittedRecord.placeName}
            </p>
            <p>
              {tr(lang, 'Status:', 'ಸ್ಥಿತಿ:')} {submittedRecord.status.toUpperCase()}
            </p>
          </div>
          <button
            onClick={() => {
              setSubmittedRecord(null);
              setTitle('');
              setDescription('');
              setSourceCitation('');
              setAttachmentName('');
              setAttachmentPreviewData(undefined);
              setUploadProgress(0);
              setCopyrightConfirmed(false);
              setShowPreview(false);
            }}
            className="px-5 py-2.5 rounded-lg bg-[#143628] text-white text-xs font-medium"
          >
            {tr(lang, 'Submit Another Record', 'ಮತ್ತೊಂದು ದಾಖಲೆ ಸಲ್ಲಿಸಿ')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="border-b border-stone-200 dark:border-[#24382F] pb-6 space-y-2">
        <p className="text-xs uppercase tracking-widest text-[#9A3412] dark:text-[#D97757] font-medium">
          {tr(lang, 'Public Archival Intake', 'ಸಾರ್ವಜನಿಕ ಸಂಗ್ರಹ ಸ್ವೀಕಾರ')}
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold">
          {tr(lang, 'Community Contribution Portal', 'ಸಮುದಾಯ ಕೊಡುಗೆ ವೇದಿಕೆ')}
        </h1>
        <p className="text-sm text-stone-600 dark:text-stone-400 max-w-2xl">
          {tr(
            lang,
            'Share historical photographs, family documents, oral histories, local legends, festival details, or folk recordings from Moodbidri and Mangaluru. Every contribution enters a curator moderation queue before appearing publicly.',
            'ಮೂಡುಬಿದಿರೆ ಮತ್ತು ಮಂಗಳೂರಿನ ಐತಿಹಾಸಿಕ ಛಾಯಾಚಿತ್ರಗಳು, ಕುಟುಂಬ ದಾಖಲೆಗಳು, ಮೌಖಿಕ ಇತಿಹಾಸ, ಸ್ಥಳೀಯ ಕಥೆಗಳು, ಹಬ್ಬದ ವಿವರಗಳು ಅಥವಾ ಜಾನಪದ ಧ್ವನಿಮುದ್ರಣಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಿ. ಪ್ರತಿ ಕೊಡುಗೆಯು ಸಂಗ್ರಾಹಕರ ಪರಿಶೀಲನೆಯ ನಂತರವೇ ಪ್ರಕಟವಾಗುತ್ತದೆ.',
          )}
        </p>
      </div>

      {error && (
        <div className="flex items-center gap-2 p-3.5 rounded-lg bg-red-50 dark:bg-red-950/40 text-red-800 dark:text-red-200 text-xs border border-red-200 dark:border-red-900">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-8 p-6 sm:p-8 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium mb-1.5">
                {tr(lang, 'Contribution Type *', 'ಕೊಡುಗೆಯ ಪ್ರಕಾರ *')}
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as CommunityContribution['type'])}
                className="w-full px-3 py-2.5 rounded-lg border border-stone-300 dark:border-[#2A4237] bg-white dark:bg-[#0E1713] text-xs"
              >
                {contributionTypes.map((ct) => (
                  <option key={ct} value={ct}>
                    {lang === 'kn' ? CONTRIB_TYPE_KN[ct] ?? ct : ct}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium mb-1.5">
                {tr(lang, 'Place / Locality *', 'ಸ್ಥಳ / ಪ್ರದೇಶ *')}
              </label>
              <input
                type="text"
                required
                value={placeName}
                onChange={(e) => setPlaceName(e.target.value)}
                placeholder={tr(lang, 'e.g., Jain Pet Moodbidri / Bunder Mangaluru', 'ಉದಾ., ಜೈನ ಪೇಟೆ ಮೂಡುಬಿದಿರೆ / ಬಂದರ್ ಮಂಗಳೂರು')}
                className="w-full px-3 py-2.5 rounded-lg border border-stone-300 dark:border-[#2A4237] bg-white dark:bg-[#0E1713] text-sm outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium mb-1.5">
              {tr(lang, 'Title of Record or Story *', 'ದಾಖಲೆ ಅಥವಾ ಕಥೆಯ ಶೀರ್ಷಿಕೆ *')}
            </label>
            <input
              type="text"
              required
              minLength={4}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={tr(lang, 'e.g., 1960s Bunder Spice Market Weighing Scales', 'ಉದಾ., 1960ರ ದಶಕದ ಬಂದರು ಸಾಂಬಾರು ಮಾರುಕಟ್ಟೆಯ ತಕ್ಕಡಿಗಳು')}
              className="w-full px-3 py-2.5 rounded-lg border border-stone-300 dark:border-[#2A4237] bg-white dark:bg-[#0E1713] text-sm outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium mb-1.5">
                {tr(lang, 'Category', 'ವರ್ಗ')}
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg border border-stone-300 dark:border-[#2A4237] bg-white dark:bg-[#0E1713] text-xs"
              >
                {CONTRIB_CAT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {lang === 'kn' ? opt.kn : opt.value}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium mb-1.5">
                {tr(lang, 'Date / Approximate Era (leave blank if unknown)', 'ದಿನಾಂಕ / ಅಂದಾಜು ಕಾಲ (ತಿಳಿಯದಿದ್ದರೆ ಖಾಲಿ ಬಿಡಿ)')}
              </label>
              <input
                type="text"
                value={yearOrDate}
                onChange={(e) => setYearOrDate(e.target.value)}
                placeholder={tr(lang, 'e.g., c. 1955 or Date unknown', 'ಉದಾ., ಸುಮಾರು 1955 ಅಥವಾ ದಿನಾಂಕ ತಿಳಿದಿಲ್ಲ')}
                className="w-full px-3 py-2.5 rounded-lg border border-stone-300 dark:border-[#2A4237] bg-white dark:bg-[#0E1713] text-sm outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium mb-1.5">
              {tr(lang, 'Source & Attribution Citation *', 'ಮೂಲ ಮತ್ತು ಆಕರ ಉಲ್ಲೇಖ *')}
            </label>
            <input
              type="text"
              required
              value={sourceCitation}
              onChange={(e) => setSourceCitation(e.target.value)}
              placeholder={tr(lang, 'e.g., Personal family album of K. Pai, or interview with elder...', 'ಉದಾ., ಕುಟುಂಬದ ಹಳೆಯ ಆಲ್ಬಮ್ ಅಥವಾ ಹಿರಿಯರೊಂದಿಗೆ ಸಂದರ್ಶನ...')}
              className="w-full px-3 py-2.5 rounded-lg border border-stone-300 dark:border-[#2A4237] bg-white dark:bg-[#0E1713] text-sm outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium mb-1.5">
              {tr(lang, 'Detailed Description / Transcript *', 'ವಿವರವಾದ ಮಾಹಿತಿ / ಲಿಪ್ಯಂತರ *')}
            </label>
            <textarea
              rows={4}
              required
              minLength={15}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={tr(
                lang,
                'Share historical context, people depicted, exact location notes, or Kannada/Tulu oral text...',
                'ಐತಿಹಾಸಿಕ ಹಿನ್ನೆಲೆ, ಸ್ಥಳದ ವಿವರ ಅಥವಾ ಕನ್ನಡ/ತುಳು ಮೌಖಿಕ ಪಠ್ಯವನ್ನು ಹಂಚಿಕೊಳ್ಳಿ...',
              )}
              className="w-full px-3 py-2.5 rounded-lg border border-stone-300 dark:border-[#2A4237] bg-white dark:bg-[#0E1713] text-sm outline-none"
            />
          </div>

          {/* File Upload Area with Progress */}
          <div className="p-4 rounded-xl border border-dashed border-stone-300 dark:border-[#345244] bg-[#F7F4EE] dark:bg-[#0E1713] space-y-3">
            <label className="flex flex-col items-center justify-center gap-2 cursor-pointer py-3 text-center">
              <Upload className="w-6 h-6 text-[#143628] dark:text-[#7CC49E]" />
              <span className="text-xs font-medium">
                {tr(
                  lang,
                  'Attach Archival Image, Document, Audio, or Video Reference (Optional, max 1.8 MB)',
                  'ಸಂಗ್ರಹ ಚಿತ್ರ, ದಾಖಲೆ, ಆಡಿಯೋ ಅಥವಾ ವೀಡಿಯೊ ಲಗತ್ತಿಸಿ (ಐಚ್ಛಿಕ, ಗರಿಷ್ಠ 1.8 MB)',
                )}
              </span>
              <input
                type="file"
                accept="image/*,application/pdf,audio/*,video/*"
                onChange={handleFileChange}
                className="sr-only"
              />
            </label>
            {attachmentName && (
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 truncate">
                    <FileText className="w-3.5 h-3.5" />
                    {attachmentName}
                  </span>
                  <span className="tabular-nums font-medium">{uploadProgress}%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-stone-200 dark:bg-[#24382F] overflow-hidden">
                  <div
                    className="h-full bg-[#143628] dark:bg-[#7CC49E] transition-all"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium mb-1.5">
                {tr(lang, 'Contributor Name *', 'ಕೊಡುಗೆದಾರರ ಹೆಸರು *')}
              </label>
              <input
                type="text"
                required
                value={contributorName}
                onChange={(e) => setContributorName(e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg border border-stone-300 dark:border-[#2A4237] bg-white dark:bg-[#0E1713] text-sm outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1.5">
                {tr(lang, 'Email (for status updates)', 'ಇಮೇಲ್ (ಸ್ಥಿತಿ ನವೀಕರಣಗಳಿಗಾಗಿ)')}
              </label>
              <input
                type="email"
                value={contributorEmail}
                onChange={(e) => setContributorEmail(e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg border border-stone-300 dark:border-[#2A4237] bg-white dark:bg-[#0E1713] text-sm outline-none"
              />
            </div>
          </div>

          <label className="flex items-start gap-2.5 text-xs text-stone-600 dark:text-stone-300 cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={copyrightConfirmed}
              onChange={(e) => setCopyrightConfirmed(e.target.checked)}
              className="mt-0.5 accent-[#143628]"
            />
            <span>
              {tr(
                lang,
                'I confirm that I hold the copyright or documented community/family permission to share this material for non-commercial digital heritage preservation, and that any uncertain dates have not been fabricated.',
                'ವಾಣಿಜ್ಯೇತರ ಡಿಜಿಟಲ್ ಪರಂಪರೆ ಸಂರಕ್ಷಣೆಗಾಗಿ ಈ ಸಾಮಗ್ರಿಯನ್ನು ಹಂಚಿಕೊಳ್ಳಲು ನನ್ನ ಬಳಿ ಹಕ್ಕುಸ್ವಾಮ್ಯ ಅಥವಾ ಕುಟುಂಬ/ಸಮುದಾಯದ ಅನುಮತಿ ಇದೆ ಹಾಗೂ ಅನಿಶ್ಚಿತ ದಿನಾಂಕಗಳನ್ನು ಊಹಿಸಿ ಸೇರಿಸಿಲ್ಲ ಎಂದು ದೃಢೀಕರಿಸುತ್ತೇನೆ.',
              )}
            </span>
          </label>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setShowPreview((p) => !p)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-stone-300 dark:border-[#2A4237] text-xs font-medium whitespace-nowrap"
            >
              <Eye className="w-4 h-4" />
              <span>
                {showPreview
                  ? tr(lang, 'Hide Preview', 'ಪೂರ್ವವೀಕ್ಷಣೆ ಮರೆಮಾಡಿ')
                  : tr(lang, 'Preview Submission', 'ಸಲ್ಲಿಕೆ ಪೂರ್ವವೀಕ್ಷಿಸಿ')}
              </span>
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-2.5 rounded-lg bg-[#143628] hover:bg-[#1B4332] text-white text-xs font-semibold disabled:opacity-60 whitespace-nowrap"
            >
              {submitting
                ? tr(lang, 'Submitting...', 'ಸಲ್ಲಿಸಲಾಗುತ್ತಿದೆ...')
                : tr(lang, 'Submit for Curator Approval', 'ಸಂಗ್ರಾಹಕರ ಅನುಮೋದನೆಗೆ ಸಲ್ಲಿಸಿ')}
            </button>
          </div>
        </form>

        {/* Live Preview & Guidelines Sidebar */}
        <aside className="lg:col-span-4 space-y-5">
          {showPreview ? (
            <div className="p-5 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-[#143628] dark:border-[#6EB28D] space-y-3">
              <p className="text-[11px] uppercase tracking-wider text-[#9A3412] dark:text-[#D97757] font-semibold">
                {tr(lang, 'Pre-Submission Preview', 'ಸಲ್ಲಿಕೆ ಪೂರ್ವವೀಕ್ಷಣೆ')}
              </p>
              {attachmentPreviewData && (
                <img
                  src={attachmentPreviewData}
                  alt={tr(lang, 'Attachment preview', 'ಲಗತ್ತು ಪೂರ್ವವೀಕ್ಷಣೆ')}
                  className="w-full aspect-[4/3] object-cover rounded-lg border border-stone-200 dark:border-[#24382F]"
                />
              )}
              <p className="text-xs text-stone-500">
                {lang === 'kn' ? CONTRIB_TYPE_KN[type] ?? type : type} · {placeName}
              </p>
              <h3 className="font-display text-2xl font-semibold">
                {title || tr(lang, 'Untitled Submission', 'ಶೀರ್ಷಿಕೆಯಿಲ್ಲದ ಸಲ್ಲಿಕೆ')}
              </h3>
              <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                {description || tr(lang, 'Description preview will appear here.', 'ವಿವರಣೆಯ ಪೂರ್ವವೀಕ್ಷಣೆ ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ.')}
              </p>
              <p className="text-[11px] text-stone-500">
                {tr(lang, 'Date:', 'ದಿನಾಂಕ:')} {yearOrDate || tr(lang, 'Date unknown', 'ದಿನಾಂಕ ತಿಳಿದಿಲ್ಲ')} ·{' '}
                {tr(lang, 'Source:', 'ಮೂಲ:')} {sourceCitation || tr(lang, 'Pending', 'ಬಾಕಿ ಇದೆ')}
              </p>
            </div>
          ) : (
            <div className="p-5 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] space-y-3 text-xs text-stone-600 dark:text-stone-300">
              <h3 className="font-display text-2xl font-semibold text-[#1C1917] dark:text-white">
                {tr(lang, 'Preservation Guidelines', 'ಸಂರಕ್ಷಣಾ ಮಾರ್ಗಸೂಚಿಗಳು')}
              </h3>
              <ul className="space-y-2 list-disc pl-4 leading-relaxed">
                <li>
                  {tr(
                    lang,
                    'Never upload copyrighted news photographs or commercial stock images without written permission.',
                    'ಲಿಖಿತ ಅನುಮತಿ ಇಲ್ಲದೆ ಹಕ್ಕುಸ್ವಾಮ್ಯ ಹೊಂದಿರುವ ಸುದ್ದಿ ಚಿತ್ರಗಳು ಅಥವಾ ವಾಣಿಜ್ಯ ಚಿತ್ರಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಬೇಡಿ.',
                  )}
                </li>
                <li>
                  {tr(
                    lang,
                    'When a year is approximate or unknown, explicitly state "Date unknown" or "c. 1950s".',
                    'ವರ್ಷ ಅಂದಾಜು ಆಗಿದ್ದರೆ ಅಥವಾ ತಿಳಿಯದಿದ್ದರೆ ಸ್ಪಷ್ಟವಾಗಿ "ದಿನಾಂಕ ತಿಳಿದಿಲ್ಲ" ಅಥವಾ "ಸುಮಾರು 1950ರ ದಶಕ" ಎಂದು ನಮೂದಿಸಿ.',
                  )}
                </li>
                <li>
                  {tr(
                    lang,
                    'All community records enter a Pending Review state and are verified by curators before public display.',
                    'ಎಲ್ಲಾ ಸಮುದಾಯ ದಾಖಲೆಗಳು ಸಾರ್ವಜನಿಕ ಪ್ರದರ್ಶನಕ್ಕೂ ಮೊದಲು ಸಂಗ್ರಾಹಕರ ಪರಿಶೀಲನೆಗೆ ಒಳಗಾಗುತ್ತವೆ.',
                  )}
                </li>
              </ul>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
};

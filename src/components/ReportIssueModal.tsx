import React, { useState } from 'react';
import { X, CheckCircle2, AlertCircle } from 'lucide-react';
import { LanguageCode } from '../types/heritage';
import { tr } from '../i18n/translations';

interface ReportIssueModalProps {
  open: boolean;
  lang?: LanguageCode;
  targetType: string;
  targetId: string;
  targetTitle: string;
  onClose: () => void;
}

export const ReportIssueModal: React.FC<ReportIssueModalProps> = ({
  open,
  lang = 'en',
  targetType,
  targetId,
  targetTitle,
  onClose,
}) => {
  const [note, setNote] = useState('');
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (note.trim().length < 8) {
      setError(
        tr(
          lang,
          'Please describe the factual correction or source note (at least 8 characters).',
          'ದಯವಿಟ್ಟು ತಿದ್ದುಪಡಿ ಅಥವಾ ಆಕರ ಮಾಹಿತಿಯನ್ನು ವಿವರಿಸಿ (ಕನಿಷ್ಠ 8 ಅಕ್ಷರಗಳು).',
        ),
      );
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/report-issue', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetType,
          targetId,
          targetTitle,
          note,
          reporterEmail: email || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || tr(lang, 'Could not send report.', 'ವರದಿಯನ್ನು ಕಳುಹಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.'));
      } else {
        setSuccess(true);
      }
    } catch {
      setError(tr(lang, 'Network error while sending report.', 'ವರದಿ ಕಳುಹಿಸುವಾಗ ನೆಟ್‌ವರ್ಕ್ ದೋಷ.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="w-full max-w-lg bg-[#FBF9F5] dark:bg-[#14211B] rounded-xl border border-stone-200 dark:border-[#24382F] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-stone-200 dark:border-[#24382F]">
          <div>
            <h3 className="font-display text-2xl font-semibold">
              {tr(lang, 'Report Incorrect Information', 'ತಪ್ಪು ಮಾಹಿತಿ ವರದಿ ಮಾಡಿ')}
            </h3>
            <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
              {tr(lang, 'Record:', 'ದಾಖಲೆ:')} {targetTitle}
            </p>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-stone-100 dark:hover:bg-[#1D2F27]">
            <X className="w-4 h-4" />
          </button>
        </div>

        {success ? (
          <div className="py-8 text-center space-y-3">
            <CheckCircle2 className="w-10 h-10 text-[#143628] dark:text-[#7CC49E] mx-auto" />
            <p className="font-medium">
              {tr(lang, 'Thank you for helping verify our heritage archive.', 'ನಮ್ಮ ಪರಂಪರೆ ಸಂಗ್ರಹವನ್ನು ಪರಿಶೀಲಿಸಲು ಸಹಾಯ ಮಾಡಿದ್ದಕ್ಕೆ ಧನ್ಯವಾದಗಳು.')}
            </p>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              {tr(lang, 'Your correction note has been logged for curator review.', 'ನಿಮ್ಮ ತಿದ್ದುಪಡಿ ಟಿಪ್ಪಣಿಯನ್ನು ಸಂಗ್ರಾಹಕರ ಪರಿಶೀಲನೆಗೆ ದಾಖಲಿಸಲಾಗಿದೆ.')}
            </p>
            <button
              onClick={() => {
                setSuccess(false);
                setNote('');
                onClose();
              }}
              className="mt-2 px-4 py-2 rounded-lg bg-[#143628] text-white text-xs font-medium"
            >
              {tr(lang, 'Close', 'ಮುಚ್ಚಿ')}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 pt-4">
            {error && (
              <div className="flex items-center gap-2 p-3 rounded-lg bg-red-50 dark:bg-red-950/40 text-red-800 dark:text-red-200 text-xs border border-red-200 dark:border-red-900">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}
            <div>
              <label className="block text-xs font-medium mb-1.5">
                {tr(lang, 'Correction Details & Reference Source *', 'ತಿದ್ದುಪಡಿ ವಿವರಗಳು ಮತ್ತು ಆಕರ ಮೂಲ *')}
              </label>
              <textarea
                rows={4}
                required
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder={tr(
                  lang,
                  'Describe any inaccurate historical date, Kannada spelling, timing, or citation...',
                  'ತಪ್ಪಾದ ಐತಿಹಾಸಿಕ ದಿನಾಂಕ, ಕನ್ನಡ ಕಾಗುಣಿತ, ಸಮಯ ಅಥವಾ ಉಲ್ಲೇಖವನ್ನು ವಿವರಿಸಿ...',
                )}
                className="w-full rounded-lg border border-stone-300 dark:border-[#2A4237] bg-white dark:bg-[#0E1713] px-3 py-2 text-sm outline-none focus:border-[#143628]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1.5">
                {tr(lang, 'Your Email (Optional)', 'ನಿಮ್ಮ ಇಮೇಲ್ (ಐಚ್ಛಿಕ)')}
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="curator@example.org"
                className="w-full rounded-lg border border-stone-300 dark:border-[#2A4237] bg-white dark:bg-[#0E1713] px-3 py-2 text-sm outline-none focus:border-[#143628]"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg border border-stone-300 dark:border-[#2A4237] text-xs font-medium"
              >
                {tr(lang, 'Cancel', 'ರದ್ದುಮಾಡಿ')}
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="px-4 py-2 rounded-lg bg-[#9A3412] hover:bg-[#7C2D12] text-white text-xs font-medium disabled:opacity-60"
              >
                {submitting
                  ? tr(lang, 'Submitting...', 'ಸಲ್ಲಿಸಲಾಗುತ್ತಿದೆ...')
                  : tr(lang, 'Submit Correction', 'ತಿದ್ದುಪಡಿ ಸಲ್ಲಿಸಿ')}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

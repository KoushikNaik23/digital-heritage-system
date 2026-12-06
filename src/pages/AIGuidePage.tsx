import React, { useEffect, useState } from 'react';
import {
  Send,
  Mic,
  Volume2,
  Square,
  AlertCircle,
  BookOpen,
  ArrowUpRight,
  Info,
  Loader2,
} from 'lucide-react';
import { GuideMessage, HeritagePlace, LanguageCode } from '../types/heritage';
import { tr } from '../i18n/translations';

interface AIGuidePageProps {
  lang: LanguageCode;
  places: HeritagePlace[];
  onSelectPlace: (id: string) => void;
}

const WELCOME_EN =
  'Welcome to Karavali Heritage Guide. Ask me about Moodbidri and Mangaluru’s verified monuments, festivals, coastal languages, or cultural highlights. I answer using our verified museum catalog and flag whenever local verification is needed.';
const WELCOME_KN =
  'ನಮಸ್ಕಾರ! ನಾನು ಕರಾವಳಿ ಪರಂಪರೆ ಮಾರ್ಗದರ್ಶಿ. ಮೂಡುಬಿದಿರೆ ಮತ್ತು ಮಂಗಳೂರಿನ ದೃಢೀಕೃತ ಸ್ಮಾರಕಗಳು, ಹಬ್ಬಗಳು, ಕರಾವಳಿ ಭಾಷೆಗಳು ಮತ್ತು ಜಾನಪದ ಕಲೆಗಳ ಬಗ್ಗೆ ಕೇಳಿ. ನಮ್ಮ ಸಂಗ್ರಹದ ಆಧಾರದ ಮೇಲೆ ಉತ್ತರಿಸಲಾಗುತ್ತದೆ.';

export const AIGuidePage: React.FC<AIGuidePageProps> = ({ lang, places, onSelectPlace }) => {
  const [guideLang, setGuideLang] = useState<LanguageCode>(lang);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [listening, setListening] = useState(false);
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  const [messages, setMessages] = useState<GuideMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: lang === 'kn' ? WELCOME_KN : WELCOME_EN,
      citedPlaceIds: ['saavira-kambada-basadi', 'mangaladevi-temple'],
      citedSources: ['Moodbidri & Mangaluru Verified Museum Catalog'],
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  useEffect(() => {
    setGuideLang(lang);
    setMessages((prev) =>
      prev.map((m) =>
        m.id === 'welcome'
          ? {
              ...m,
              text: lang === 'kn' ? WELCOME_KN : WELCOME_EN,
            }
          : m,
      ),
    );
  }, [lang]);

  const suggestedQuestions =
    guideLang === 'kn'
      ? [
          'ಸಾವಿರ ಕಂಬದ ಬಸದಿಯ ವಾಸ್ತುಶಿಲ್ಪ ಮತ್ತು ಇತಿಹಾಸವನ್ನು ವಿವರಿಸಿ.',
          'ಮಂಗಳೂರಿನಲ್ಲಿ ಅರ್ಧ ದಿನದ ಪರಂಪರೆ ಪ್ರವಾಸ ಮಾರ್ಗವನ್ನು ಸೂಚಿಸಿ.',
          'ಕಂಬಳ ಮತ್ತು ಭೂತ ಕೋಲ ಹಬ್ಬಗಳ ಮಹತ್ವವೇನು?',
        ]
      : [
          'Explain the history and architecture of Saavira Kambada Basadi.',
          'Suggest a half-day coastal heritage route in Mangaluru.',
          'What is the significance of the 968 CE bronze statue at Kadri?',
          'Tell me about Tulu Paddana and Yakshagana traditions.',
        ];

  const askGuide = async (promptText?: string) => {
    const q = (promptText ?? input).trim();
    if (!q || loading) return;

    setErrorMsg('');
    const userMsg: GuideMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: q,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages((prev) => [...prev, userMsg]);
    if (!promptText) setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/heritage-guide', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: q, language: guideLang }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(
          data.error ||
            tr(lang, 'Heritage Guide request could not be completed.', 'ಪರಂಪರೆ ಮಾರ್ಗದರ್ಶಿ ವಿನಂತಿಯನ್ನು ಪೂರ್ಣಗೊಳಿಸಲಾಗಲಿಲ್ಲ.'),
        );
      } else {
        const assistantMsg: GuideMessage = {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: data.answer || tr(lang, 'No response received.', 'ಯಾವುದೇ ಉತ್ತರ ಲಭ್ಯವಾಗಿಲ್ಲ.'),
          citedPlaceIds: Array.isArray(data.citedPlaceIds) ? data.citedPlaceIds : [],
          citedSources: Array.isArray(data.citedSources) ? data.citedSources : [],
          uncertaintyNote: data.uncertaintyNote || '',
          suggestedTrail: data.suggestedTrail || '',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        setMessages((prev) => [...prev, assistantMsg]);
      }
    } catch {
      setErrorMsg(
        tr(lang, 'Network error connecting to the server-side Heritage Guide.', 'ಸರ್ವರ್ ಮಾರ್ಗದರ್ಶಿಗೆ ಸಂಪರ್ಕಿಸಲು ನೆಟ್‌ವರ್ಕ್ ದೋಷ.'),
      );
    } finally {
      setLoading(false);
    }
  };

  const handleVoiceInput = () => {
    const SpeechRec =
      (window as unknown as { SpeechRecognition?: new () => unknown; webkitSpeechRecognition?: new () => unknown })
        .SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => unknown }).webkitSpeechRecognition;

    if (!SpeechRec) {
      setErrorMsg(tr(lang, 'Voice input is not supported in this browser.', 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಬೆಂಬಲಿತವಾಗಿಲ್ಲ.'));
      return;
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const recognition = new (SpeechRec as any)();
    recognition.lang = guideLang === 'kn' ? 'kn-IN' : 'en-IN';
    recognition.interimResults = false;
    setListening(true);
    recognition.onresult = (event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => {
      const transcript = event.results[0]?.[0]?.transcript || '';
      if (transcript) setInput(transcript);
      setListening(false);
    };
    recognition.onerror = () => setListening(false);
    recognition.onend = () => setListening(false);
    recognition.start();
  };

  const toggleSpeak = (msg: GuideMessage) => {
    if (!('speechSynthesis' in window)) return;
    if (speakingId === msg.id) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
      return;
    }
    window.speechSynthesis.cancel();
    const utt = new SpeechSynthesisUtterance(msg.text);
    utt.lang = guideLang === 'kn' ? 'kn-IN' : 'en-IN';
    utt.onend = () => setSpeakingId(null);
    setSpeakingId(msg.id);
    window.speechSynthesis.speak(utt);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-stone-200 dark:border-[#24382F] pb-5">
        <div>
          <p className="text-xs uppercase tracking-widest text-[#9A3412] dark:text-[#D97757] font-medium">
            {tr(lang, 'Verified Museum Assistant', 'ದೃಢೀಕೃತ ವಸ್ತುಸಂಗ್ರಹಾಲಯ ಸಹಾಯಕ')}
          </p>
          <h1 className="font-display text-4xl font-semibold mt-1">
            {tr(lang, 'Karavali Heritage Guide', 'ಕರಾವಳಿ ಪರಂಪರೆ ಮಾರ್ಗದರ್ಶಿ')}
          </h1>
          <p className="text-xs text-stone-600 dark:text-stone-400 mt-1">
            {tr(
              lang,
              'Grounded in the Moodbidri & Mangaluru archival catalog · English & ಕನ್ನಡ support',
              'ಮೂಡುಬಿದಿರೆ ಮತ್ತು ಮಂಗಳೂರಿನ ದೃಢೀಕೃತ ಸಂಗ್ರಹ ಪಟ್ಟಿಯನ್ನು ಆಧರಿಸಿದೆ · English ಮತ್ತು ಕನ್ನಡ ಬೆಂಬಲ',
            )}
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-lg bg-stone-200/70 dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] self-start">
          <button
            onClick={() => setGuideLang('en')}
            className={`px-3 py-1.5 rounded text-xs font-medium ${
              guideLang === 'en' ? 'bg-white dark:bg-[#263D33] shadow-xs' : 'text-stone-500'
            }`}
          >
            English
          </button>
          <button
            onClick={() => setGuideLang('kn')}
            className={`px-3 py-1.5 rounded text-xs font-medium ${
              guideLang === 'kn' ? 'bg-white dark:bg-[#263D33] shadow-xs' : 'text-stone-500'
            }`}
          >
            ಕನ್ನಡ
          </button>
        </div>
      </div>

      {/* Suggested Questions */}
      <div className="flex flex-wrap gap-2">
        {suggestedQuestions.map((sq, i) => (
          <button
            key={i}
            onClick={() => askGuide(sq)}
            disabled={loading}
            className="text-left px-3.5 py-2 rounded-lg border border-stone-200 dark:border-[#2A4237] bg-[#FBF9F5] dark:bg-[#14211B] hover:border-[#143628] text-xs transition-colors"
          >
            {sq}
          </button>
        ))}
      </div>

      {/* Chat Transcript */}
      <div className="rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] p-5 space-y-5 min-h-[380px] max-h-[560px] overflow-y-auto">
        {messages.map((msg) => {
          const citedPlaces = (msg.citedPlaceIds || [])
            .map((id) => places.find((p) => p.id === id))
            .filter((p): p is HeritagePlace => Boolean(p));

          return (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-xl p-4 space-y-3 ${
                  msg.role === 'user'
                    ? 'bg-[#143628] text-white'
                    : 'bg-[#F7F4EE] dark:bg-[#0E1713] border border-stone-200 dark:border-[#24382F]'
                }`}
              >
                <div className="flex items-center justify-between gap-4 text-[11px] opacity-75">
                  <span>
                    {msg.role === 'user'
                      ? tr(lang, 'Visitor', 'ಸಂದರ್ಶಕರು')
                      : tr(lang, 'Karavali Heritage Guide', 'ಕರಾವಳಿ ಪರಂಪರೆ ಮಾರ್ಗದರ್ಶಿ')}
                  </span>
                  <span>{msg.timestamp}</span>
                </div>

                <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>

                {msg.uncertaintyNote && (
                  <div className="flex items-start gap-2 p-2.5 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 text-xs text-amber-900 dark:text-amber-200">
                    <Info className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{msg.uncertaintyNote}</span>
                  </div>
                )}

                {msg.suggestedTrail && (
                  <p className="text-xs text-[#143628] dark:text-[#7CC49E] font-medium">
                    {tr(lang, 'Suggested Route:', 'ಸೂಚಿಸಿದ ಮಾರ್ಗ:')} {msg.suggestedTrail}
                  </p>
                )}

                {citedPlaces.length > 0 && (
                  <div className="pt-2 border-t border-stone-200/70 dark:border-[#24382F] space-y-2">
                    <p className="text-[11px] font-medium text-stone-500 dark:text-stone-400">
                      {tr(lang, 'Related Verified Heritage Places:', 'ಸಂಬಂಧಿತ ದೃಢೀಕೃತ ಪರಂಪರೆಯ ತಾಣಗಳು:')}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {citedPlaces.map((cp) => (
                        <button
                          key={cp.id}
                          onClick={() => onSelectPlace(cp.id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white dark:bg-[#192821] border border-stone-200 dark:border-[#2A4237] text-xs font-medium hover:border-[#143628]"
                        >
                          <span>{cp.name}</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {msg.citedSources && msg.citedSources.length > 0 && (
                  <div className="flex items-start gap-1.5 text-[11px] text-stone-500 dark:text-stone-400">
                    <BookOpen className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span>{tr(lang, 'Sources:', 'ಆಕರಗಳು:')} {msg.citedSources.join(' · ')}</span>
                  </div>
                )}

                {msg.role === 'assistant' && (
                  <div className="flex justify-end">
                    <button
                      onClick={() => toggleSpeak(msg)}
                      className="inline-flex items-center gap-1 text-[11px] text-stone-500 hover:text-[#143628] dark:hover:text-white"
                    >
                      {speakingId === msg.id ? (
                        <>
                          <Square className="w-3 h-3" />
                          <span>{tr(lang, 'Stop Voice', 'ಧ್ವನಿ ನಿಲ್ಲಿಸಿ')}</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-3 h-3" />
                          <span>{tr(lang, 'Read Aloud', 'ಗಟ್ಟಿಯಾಗಿ ಓದಿ')}</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {loading && (
          <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>
              {tr(lang, 'Consulting verified Moodbidri & Mangaluru archives...', 'ಮೂಡುಬಿದಿರೆ ಮತ್ತು ಮಂಗಳೂರು ದೃಢೀಕೃತ ಸಂಗ್ರಹವನ್ನು ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...')}
            </span>
          </div>
        )}
      </div>

      {errorMsg && (
        <div className="flex items-center gap-2 p-3.5 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-xs text-red-800 dark:text-red-200">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Composer */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          askGuide();
        }}
        className="flex items-center gap-2"
      >
        <button
          type="button"
          onClick={handleVoiceInput}
          aria-label={tr(lang, 'Voice input', 'ಧ್ವನಿ ಇನ್‌ಪುಟ್')}
          className={`p-3 rounded-lg border transition-colors ${
            listening
              ? 'bg-[#9A3412] text-white border-[#9A3412]'
              : 'border-stone-300 dark:border-[#2A4237] bg-[#FBF9F5] dark:bg-[#14211B] hover:bg-stone-100'
          }`}
        >
          <Mic className="w-4 h-4" />
        </button>

        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={
            guideLang === 'kn'
              ? 'ಮೂಡುಬಿದಿರೆ ಅಥವಾ ಮಂಗಳೂರಿನ ಪರಂಪರೆಯ ಬಗ್ಗೆ ಕೇಳಿ...'
              : 'Ask about Moodbidri basadis, Mangaluru temples, or festivals...'
          }
          className="flex-1 px-4 py-3 rounded-lg border border-stone-300 dark:border-[#2A4237] bg-white dark:bg-[#0E1713] text-sm outline-none focus:border-[#143628]"
        />

        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#143628] hover:bg-[#1B4332] text-white text-sm font-medium disabled:opacity-55 whitespace-nowrap shrink-0"
        >
          <Send className="w-4 h-4" />
          <span>{tr(lang, 'Ask', 'ಕೇಳಿ')}</span>
        </button>
      </form>
    </div>
  );
};

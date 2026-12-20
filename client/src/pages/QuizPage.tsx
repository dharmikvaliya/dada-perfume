import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, RotateCcw } from 'lucide-react';
import { apiFetch } from '../services/api';
import type { AppLanguage, Product, WebsiteSettings } from '../types';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

interface QuizPageProps {
  settings?: WebsiteSettings;
}

interface QuizResult {
  hasVerifiedMatches: boolean;
  matches: Array<{ product: Product; score: number; reasons: string[] }>;
  summary: string;
  consultationRecommended: boolean;
}

const STEPS = [
  {
    key: 'occasion',
    qKey: 'quiz.q1',
    options: ['Everyday', 'Office', 'Wedding', 'Evening', 'Special Occasion', 'Gift'],
  },
  {
    key: 'fragranceStyle',
    qKey: 'quiz.q2',
    options: ['Fresh', 'Floral', 'Woody', 'Oud', 'Spicy', 'Sweet', 'Unsure'],
  },
  {
    key: 'intensity',
    qKey: 'quiz.q3',
    options: ['Light', 'Balanced', 'Strong', 'Unsure'],
  },
  {
    key: 'shoppingFor',
    qKey: 'quiz.q4',
    options: ['Myself', 'Someone special', 'A gift'],
  },
  {
    key: 'budget',
    qKey: 'quiz.q5',
    options: ['Under ₹500', '₹500–₹1,000', '₹1,000–₹2,000', 'Above ₹2,000', 'Flexible'],
  },
] as const;

export function QuizPage({ settings }: QuizPageProps) {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language || 'en') as AppLanguage;
  const [stepIdx, setStepIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<QuizResult | null>(null);

  const mutation = useMutation({
    mutationFn: (payload: Record<string, string>) =>
      apiFetch<{ success: boolean; data: QuizResult }>('/fragrance-recommendations', {
        method: 'POST',
        body: JSON.stringify(payload),
      }),
    onSuccess: (res) => setResult(res.data),
  });

  const current = STEPS[stepIdx];

  const handleSelect = (option: string) => {
    const next = { ...answers, [current.key]: option };
    setAnswers(next);
    if (stepIdx < STEPS.length - 1) {
      setStepIdx((i) => i + 1);
    } else {
      mutation.mutate(next);
    }
  };

  const resetQuiz = () => {
    setAnswers({});
    setStepIdx(0);
    setResult(null);
  };

  const choice = (value:string) => t('choices.'+value,{defaultValue:value});
  const summary = STEPS.map(step=>t(step.qKey)+' '+choice(answers[step.key] || '-'));
  const waUrl = buildGeneralWhatsAppUrl({
    language: lang,
    whatsappNumber: settings?.whatsappNumber,
    contextMessage: summary.join('\n'),
  });

  return (
    <div className="bg-canvas text-ink min-h-screen pt-28 pb-24">
      <div className="container-luxury max-w-3xl space-y-10">
        <div className="space-y-2 border-b border-accent/20 pb-6">
          <p className="text-xs uppercase tracking-[0.24em] text-accent">{t('quiz.kicker')}</p>
          <h1 className="font-display text-4xl md:text-5xl indic-safe">{t('quiz.heading')}</h1>
        </div>

        {mutation.isError && <button onClick={()=>mutation.mutate(answers)}>{t('shop.retry')}</button>}
        {!result ? (
          <div className="bg-panel border border-accent/25 p-6 md:p-10 space-y-8">
            <div className="flex items-center justify-between text-xs text-accent">
              <span>
                {t('quiz.step')} {stepIdx + 1} {t('quiz.of')} {STEPS.length}
              </span>
              <div className="w-36 h-1 bg-canvas overflow-hidden">
                <div
                  className="h-full bg-accent transition-all duration-300"
                  style={{ width: `${((stepIdx + 1) / STEPS.length) * 100}%` }}
                />
              </div>
            </div>

            <h2 className="font-display text-2xl md:text-3xl indic-safe">{t(current.qKey)}</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {current.options.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  disabled={mutation.isPending} onClick={() => handleSelect(opt)}
                  className={`p-4 text-left border transition-colors ${
                    answers[current.key] === opt
                      ? 'border-accent bg-accent/15 text-ink'
                      : 'border-accent/25 hover:border-accent text-ink/85'
                  }`}
                >
                  <span className="text-sm">{choice(opt)}</span>
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-accent/15">
              <button
                type="button"
                disabled={stepIdx === 0}
                onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-subtle hover:text-ink disabled:opacity-40"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{t('quiz.back')}</span>
              </button>

              <button
                type="button"
                onClick={resetQuiz}
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-subtle hover:text-accent"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t('quiz.restart')}</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-panel border border-accent/25 p-6 md:p-10 space-y-8">
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.2em] text-accent">{t('shop.summary')}</p>
              <p className="text-sm md:text-base text-ink/85 leading-relaxed">{result.hasVerifiedMatches ? result.summary : t('shop.consult')}</p>
            </div>

            <ul className="space-y-2">{summary.map((line,i)=><li key={i}><button className="text-left underline underline-offset-4" onClick={()=>{setResult(null);setStepIdx(i)}}>{line}</button></li>)}</ul>
            {result.hasVerifiedMatches && result.matches.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {result.matches.map((m) => (
                  <Link
                    key={m.product._id}
                    to={`/products/${m.product.slug}`}
                    className="p-4 bg-canvas border border-accent/25 hover:border-accent space-y-3"
                  >
                    <img src={m.product.primaryImage} alt={m.product.name} className="w-full aspect-[3/4] object-cover" />
                    <h3 className="font-display text-2xl">{m.product.name}</h3>
                    <p className="text-xs text-accent">{m.reasons.join(' · ')}</p>
                  </Link>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3.5 bg-accent hover:bg-highlight text-on-accent text-xs font-semibold uppercase tracking-[0.18em]"
              >
                {t('quiz.whatsappConsult')}
              </a>
              <button
                type="button"
                onClick={resetQuiz}
                className="px-6 py-3.5 border border-accent/35 text-xs uppercase tracking-[0.18em] hover:border-accent"
              >
                {t('quiz.restart')}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

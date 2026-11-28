import { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  HelpCircle,
  Lightbulb,
  Loader2,
  MessageSquareText,
  XCircle,
} from 'lucide-react';
import { requestTutorHelp } from '../services/testGenerator';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export default function QuestionCard({
  question,
  index,
  selectedOption,
  isHintVisible,
  onSelectAnswer,
  onToggleHint,
}) {
  const [aiTutorText, setAiTutorText] = useState('');
  const [isTutorLoading, setIsTutorLoading] = useState(false);

  const isAnswered = selectedOption !== undefined && selectedOption !== null;
  const isCorrect = isAnswered && selectedOption === question.correctIndex;

  const handleAskDeepTutor = async () => {
    if (isTutorLoading || aiTutorText) return;
    setIsTutorLoading(true);
    try {
      const res = await requestTutorHelp({
        question: question.question,
        selectedOption: question.options[selectedOption] || '',
        correctOption: question.options[question.correctIndex] || '',
        mode: 'explanation',
      });
      setAiTutorText(res.response || '');
    } catch {
      setAiTutorText(question.explanation);
    } finally {
      setIsTutorLoading(false);
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm shadow-slate-200/50 sm:p-6 animate-fade-slide">
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700">
            {index + 1}-savol
          </span>
          {question.topicTag && (
            <span className="inline-flex items-center rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
              {question.topicTag}
            </span>
          )}
        </div>

        <span
          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
            question.difficulty === 'Oson'
              ? 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200'
              : question.difficulty === 'Qiyin'
                ? 'bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-200'
                : 'bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-200'
          }`}
        >
          {question.difficulty}
        </span>
      </div>

      <h3 className="text-base font-semibold leading-relaxed text-slate-900 sm:text-[17px] whitespace-pre-line">
        {question.question}
      </h3>

      {!isAnswered && (
        <div className="mt-3.5">
          <button
            type="button"
            onClick={() => onToggleHint(question.id)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              isHintVisible
                ? 'bg-amber-100 text-amber-900 ring-1 ring-inset ring-amber-300'
                : 'bg-amber-50 text-amber-800 hover:bg-amber-100 ring-1 ring-inset ring-amber-200/80'
            }`}
          >
            <HelpCircle className="h-3.5 w-3.5" />
            <span>{isHintVisible ? 'Maslahatni yashirish' : 'Maslahat so‘rash'}</span>
          </button>
        </div>
      )}

      {isHintVisible && (
        <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/80 px-3.5 py-3 text-sm text-amber-950 animate-fade-slide">
          <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
          <div>
            <span className="font-semibold">Maslahat: </span>
            <span className="text-amber-900">{question.hint}</span>
          </div>
        </div>
      )}

      <div
        className="mt-4 space-y-2.5"
        role="radiogroup"
        aria-label={`${index + 1}-savol variantlari`}
      >
        {question.options.map((optionText, optIdx) => {
          const letter = OPTION_LETTERS[optIdx] || String(optIdx + 1);
          const isThisSelected = selectedOption === optIdx;
          const isThisCorrect = question.correctIndex === optIdx;

          let containerClasses =
            'border-slate-200 bg-white hover:border-indigo-300 hover:bg-indigo-50/40 text-slate-800';
          let badgeClasses = 'bg-slate-100 text-slate-700';

          if (isAnswered) {
            if (isThisCorrect) {
              containerClasses =
                'border-emerald-500 bg-emerald-50/80 text-emerald-950 ring-1 ring-emerald-500/20';
              badgeClasses = 'bg-emerald-600 text-white';
            } else if (isThisSelected && !isThisCorrect) {
              containerClasses =
                'border-rose-400 bg-rose-50/80 text-rose-950 ring-1 ring-rose-400/20';
              badgeClasses = 'bg-rose-600 text-white';
            } else {
              containerClasses = 'border-slate-200/70 bg-slate-50/50 text-slate-400 opacity-75';
              badgeClasses = 'bg-slate-100 text-slate-400';
            }
          }

          return (
            <button
              key={optIdx}
              type="button"
              disabled={isAnswered}
              onClick={() => onSelectAnswer(question.id, optIdx)}
              className={`group flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-3 text-left text-sm transition-all ${
                isAnswered ? 'cursor-default' : 'cursor-pointer active:scale-[0.995]'
              } ${containerClasses}`}
            >
              <div className="flex items-start gap-3">
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold transition-colors ${badgeClasses}`}
                >
                  {letter}
                </span>
                <span className="pt-0.5 font-medium leading-snug">{optionText}</span>
              </div>

              {isAnswered && isThisCorrect && (
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
              )}
              {isAnswered && isThisSelected && !isThisCorrect && (
                <XCircle className="h-5 w-5 shrink-0 text-rose-600" />
              )}
            </button>
          );
        })}
      </div>

      {isAnswered && (
        <div
          className={`mt-4 rounded-2xl border p-4 animate-fade-slide ${
            isCorrect
              ? 'border-emerald-200 bg-emerald-50/60'
              : 'border-rose-200 bg-rose-50/60'
          }`}
        >
          <div className="mb-1.5 flex items-center gap-2">
            {isCorrect ? (
              <CheckCircle2 className="h-[18px] w-[18px] shrink-0 text-emerald-600" />
            ) : (
              <XCircle className="h-[18px] w-[18px] shrink-0 text-rose-600" />
            )}
            <span
              className={`text-sm font-bold ${
                isCorrect ? 'text-emerald-800' : 'text-rose-800'
              }`}
            >
              {isCorrect
                ? 'To‘g‘ri javob! Barakalla.'
                : `Noto‘g‘ri javob — to‘g‘risi ${OPTION_LETTERS[question.correctIndex]} varianti.`}
            </span>
          </div>

          <div className="mt-2 flex items-start gap-2.5 text-sm leading-relaxed text-slate-700">
            <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
            <div>
              <span className="font-semibold text-slate-900">Tushuntirish: </span>
              <span>{question.explanation}</span>
            </div>
          </div>

          <div className="mt-3 border-t border-slate-200/70 pt-2.5">
            {!aiTutorText ? (
              <button
                type="button"
                disabled={isTutorLoading}
                onClick={handleAskDeepTutor}
                className="inline-flex items-center gap-1.5 rounded-lg bg-white/80 px-2.5 py-1.5 text-xs font-semibold text-indigo-700 ring-1 ring-inset ring-indigo-200 transition-colors hover:bg-indigo-50 cursor-pointer disabled:opacity-60"
              >
                {isTutorLoading ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    <span>Tyutor tahlil qilmoqda...</span>
                  </>
                ) : (
                  <>
                    <MessageSquareText className="h-3.5 w-3.5" />
                    <span>Tyutordan qo‘shimcha izoh olish</span>
                  </>
                )}
              </button>
            ) : (
              <div className="rounded-xl bg-white/90 px-3 py-2.5 text-xs leading-relaxed text-slate-700 ring-1 ring-indigo-100 animate-fade-slide">
                <span className="font-semibold text-indigo-700">Tyutor izohi: </span>
                <span>{aiTutorText}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

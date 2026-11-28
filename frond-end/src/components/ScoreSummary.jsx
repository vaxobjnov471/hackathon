import { Award, CheckCircle2, HelpCircle, RotateCcw, XCircle } from 'lucide-react';

export default function ScoreSummary({
  topicTitle,
  questions,
  answers,
  hintsCount,
  onRestart,
  onReviewQuestions,
}) {
  const total = questions.length;
  const correctCount = questions.reduce(
    (sum, q) => (answers[q.id] === q.correctIndex ? sum + 1 : sum),
    0
  );
  const wrongCount = total - correctCount;
  const percentage = total > 0 ? Math.round((correctCount / total) * 100) : 0;

  let feedbackTitle = 'Yaxshi harakat!';
  let feedbackText =
    'Asosiy tushunchalarni tushungansiz, biroq xato qilingan savollarning tushuntirishini qayta ko‘rib chiqish foydali bo‘ladi.';
  let accentClasses = 'from-indigo-600 to-blue-600';

  if (percentage >= 85) {
    feedbackTitle = 'Ajoyib natija!';
    feedbackText =
      'Mavzuni juda yaxshi o‘zlashtirgansiz. Endi yanada qiyinroq darajani yoki yangi mavzuni sinab ko‘rishingiz mumkin.';
    accentClasses = 'from-emerald-600 to-teal-600';
  } else if (percentage < 50) {
    feedbackTitle = 'Mashqni davom ettiring!';
    feedbackText =
      'Xavotir olmang — har bir savol ostidagi tushuntirishlarni o‘qib, testni qayta ishlab ko‘rsangiz natija albatta yaxshilanadi.';
    accentClasses = 'from-amber-500 to-orange-600';
  }

  return (
    <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm shadow-slate-200/60 sm:p-8 animate-fade-slide">
      <div className="flex flex-col items-center text-center">
        <div
          className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${accentClasses} text-white shadow-md`}
        >
          <Award className="h-8 w-8" />
        </div>

        <span className="mt-4 inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
          {topicTitle}
        </span>

        <h3 className="mt-2 font-display text-2xl font-extrabold text-slate-900">
          {feedbackTitle}
        </h3>
        <p className="mt-1.5 max-w-md text-sm leading-relaxed text-slate-600">
          {feedbackText}
        </p>

        <div className="mt-6 grid w-full max-w-lg grid-cols-3 gap-3">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5">
            <div className="text-2xl font-extrabold text-slate-900 tabular-nums">
              {percentage}%
            </div>
            <div className="mt-0.5 text-xs font-medium text-slate-500">
              Umumiy ball
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-3.5">
            <div className="flex items-center justify-center gap-1 text-2xl font-extrabold text-emerald-700 tabular-nums">
              <CheckCircle2 className="h-5 w-5" />
              <span>{correctCount}</span>
            </div>
            <div className="mt-0.5 text-xs font-medium text-emerald-700">
              To‘g‘ri javob
            </div>
          </div>

          <div className="rounded-2xl border border-rose-200 bg-rose-50/60 p-3.5">
            <div className="flex items-center justify-center gap-1 text-2xl font-extrabold text-rose-700 tabular-nums">
              <XCircle className="h-5 w-5" />
              <span>{wrongCount}</span>
            </div>
            <div className="mt-0.5 text-xs font-medium text-rose-700">
              Noto‘g‘ri
            </div>
          </div>
        </div>

        {hintsCount > 0 && (
          <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-amber-700">
            <HelpCircle className="h-3.5 w-3.5" />
            <span>Foydalanilgan maslahatlar: {hintsCount} ta</span>
          </div>
        )}

        <div className="mt-6 w-full max-w-lg text-left">
          <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Savollar bo‘yicha natija
          </div>
          <div className="grid grid-cols-5 gap-2 sm:grid-cols-10">
            {questions.map((q, idx) => {
              const ok = answers[q.id] === q.correctIndex;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => onReviewQuestions(idx)}
                  title={`${idx + 1}-savolni ko‘rish`}
                  className={`flex h-9 items-center justify-center rounded-xl text-xs font-bold transition-transform hover:scale-105 cursor-pointer ${
                    ok
                      ? 'bg-emerald-100 text-emerald-800 ring-1 ring-inset ring-emerald-300'
                      : 'bg-rose-100 text-rose-800 ring-1 ring-inset ring-rose-300'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-7 flex w-full max-w-lg flex-col gap-2.5 sm:flex-row">
          <button
            type="button"
            onClick={onRestart}
            className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-indigo-600/20 transition-all hover:bg-indigo-700 cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Qayta boshlash</span>
          </button>

          <button
            type="button"
            onClick={() => onReviewQuestions(0)}
            className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-all hover:bg-slate-50 cursor-pointer"
          >
            <span>Tushuntirishlarni ko‘rish</span>
          </button>
        </div>
      </div>
    </div>
  );
}

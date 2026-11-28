import {
  ArrowLeft,
  ArrowRight,
  CheckCheck,
  FileText,
  Info,
  LayoutList,
  Layers,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import QuestionCard from './QuestionCard';
import ScoreSummary from './ScoreSummary';

export default function TestPanel({
  quiz,
  answers,
  visibleHints,
  currentIndex,
  viewMode,
  showSummary,
  isGenerating,
  onSelectAnswer,
  onToggleHint,
  onChangeIndex,
  onChangeViewMode,
  onShowSummary,
  onRestart,
}) {
  if (isGenerating) {
    return (
      <section className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm shadow-slate-200/60 sm:p-8">
        <div className="flex flex-col items-center justify-center py-14 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
            <Sparkles className="h-7 w-7 animate-pulse" />
          </div>
          <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
            AI materialni tahlil qilib, test tuzmoqda...
          </h3>
          <p className="mt-1 max-w-sm text-sm text-slate-500">
            Fayl yoki konspekt asosida savollar, maslahatlar va batafsil tushuntirishlar tayyorlanmoqda.
          </p>
          <div className="mt-6 w-full max-w-md space-y-3">
            <div className="mx-auto h-4 w-3/4 animate-pulse rounded-full bg-slate-200/80" />
            <div className="h-11 w-full animate-pulse rounded-xl bg-slate-100" />
            <div className="h-11 w-full animate-pulse rounded-xl bg-slate-100" />
            <div className="h-11 w-full animate-pulse rounded-xl bg-slate-100" />
          </div>
        </div>
      </section>
    );
  }

  if (!quiz || quiz.questions.length === 0) {
    return (
      <section className="rounded-2xl border border-dashed border-slate-300 bg-white/80 p-8 text-center">
        <h3 className="font-display text-lg font-bold text-slate-800">
          Test hali yaratilmagan
        </h3>
        <p className="mt-1 text-sm text-slate-500">
          Chap paneldan mavzu kiriting, fayl yuklang yoki yuqoridagi namunalardan birini tanlang.
        </p>
      </section>
    );
  }

  const questions = quiz.questions;
  const total = questions.length;
  const answeredCount = questions.filter((q) => answers[q.id] !== undefined).length;
  const allAnswered = answeredCount === total;
  const progressPercent = Math.round((answeredCount / total) * 100);
  const hintsCount = Object.values(visibleHints).filter(Boolean).length;
  const activeQuestion = questions[currentIndex] || questions[0];

  const handleReviewQuestion = (idx) => {
    onShowSummary(false);
    onChangeIndex(idx);
    onChangeViewMode('single');
  };

  return (
    <section className="space-y-4">
      {/* Test Status & Controls Header */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm shadow-slate-200/50 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-display text-base font-bold text-slate-900 sm:text-lg">
                {quiz.topicTitle}
              </h2>
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                {quiz.difficulty}
              </span>
              {quiz.provider && (
                <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700">
                  {quiz.provider === 'gemini'
                    ? 'Gemini AI'
                    : quiz.provider === 'openai'
                      ? 'OpenAI'
                      : 'Aqlli Demo'}
                </span>
              )}
            </div>
            <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
              {answeredCount} / {total} ta savolga javob berildi
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1">
              <button
                type="button"
                onClick={() => {
                  onShowSummary(false);
                  onChangeViewMode('single');
                }}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  viewMode === 'single' && !showSummary
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                <span>Bittalab</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onShowSummary(false);
                  onChangeViewMode('list');
                }}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  viewMode === 'list' && !showSummary
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <LayoutList className="h-3.5 w-3.5" />
                <span>Ro‘yxat</span>
              </button>
            </div>

            {answeredCount > 0 && (
              <button
                type="button"
                onClick={onRestart}
                title="Testni qayta boshlash"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Qayta boshlash</span>
              </button>
            )}
          </div>
        </div>

        {/* Source Summary Banner */}
        {quiz.sourceSummary && (
          <div className="mt-3.5 rounded-xl border border-indigo-100 bg-indigo-50/50 px-3.5 py-2.5 text-xs leading-relaxed text-slate-700">
            <div className="mb-1 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 font-bold text-indigo-800">
                <Info className="h-3.5 w-3.5" />
                Material xulosasi:
              </span>
              {quiz.fileInfo?.file_name && (
                <span className="inline-flex items-center gap-1 rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-700 ring-1 ring-slate-200/80">
                  <FileText className="h-3 w-3 text-indigo-600" />
                  {quiz.fileInfo.file_name} ({quiz.fileInfo.extracted_chars} belgi)
                </span>
              )}
            </div>
            <p>{quiz.sourceSummary}</p>
          </div>
        )}

        {/* Progress Bar */}
        <div className="mt-4">
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-blue-500 transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Question Stepper Pills (when in single mode) */}
        {viewMode === 'single' && !showSummary && (
          <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
            {questions.map((q, idx) => {
              const ans = answers[q.id];
              const isAnswered = ans !== undefined;
              const isCorrect = isAnswered && ans === q.correctIndex;
              const isCurrent = idx === currentIndex;

              let pillStyle = 'bg-slate-100 text-slate-600 hover:bg-slate-200';
              if (isAnswered) {
                pillStyle = isCorrect
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-rose-100 text-rose-800';
              }

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => onChangeIndex(idx)}
                  className={`h-8 min-w-[2rem] rounded-lg px-2 text-xs font-bold transition-all cursor-pointer ${pillStyle} ${
                    isCurrent ? 'ring-2 ring-indigo-600 ring-offset-1' : ''
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Main Content Area: Summary / Single Question / List */}
      {showSummary ? (
        <ScoreSummary
          topicTitle={quiz.topicTitle}
          questions={questions}
          answers={answers}
          hintsCount={hintsCount}
          onRestart={onRestart}
          onReviewQuestions={handleReviewQuestion}
        />
      ) : viewMode === 'single' ? (
        <>
          <QuestionCard
            key={activeQuestion.id}
            question={activeQuestion}
            index={currentIndex}
            selectedOption={answers[activeQuestion.id]}
            isHintVisible={Boolean(visibleHints[activeQuestion.id])}
            onSelectAnswer={onSelectAnswer}
            onToggleHint={onToggleHint}
          />

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white px-4 py-3.5 shadow-sm shadow-slate-200/40 sm:px-5">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => onChangeIndex(currentIndex - 1)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer sm:text-sm"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Oldingi</span>
            </button>

            <span className="text-xs font-semibold text-slate-500 tabular-nums">
              {currentIndex + 1} / {total}
            </span>

            {currentIndex < total - 1 ? (
              <button
                type="button"
                onClick={() => onChangeIndex(currentIndex + 1)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 cursor-pointer sm:text-sm"
              >
                <span>Keyingi savol</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                disabled={!allAnswered}
                onClick={() => onShowSummary(true)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300 cursor-pointer sm:text-sm"
              >
                <CheckCheck className="h-4 w-4" />
                <span>Natijani ko‘rish</span>
              </button>
            )}
          </div>
        </>
      ) : (
        <div className="space-y-4">
          {questions.map((q, idx) => (
            <QuestionCard
              key={q.id}
              question={q}
              index={idx}
              selectedOption={answers[q.id]}
              isHintVisible={Boolean(visibleHints[q.id])}
              onSelectAnswer={onSelectAnswer}
              onToggleHint={onToggleHint}
            />
          ))}

          {allAnswered && (
            <ScoreSummary
              topicTitle={quiz.topicTitle}
              questions={questions}
              answers={answers}
              hintsCount={hintsCount}
              onRestart={onRestart}
              onReviewQuestions={handleReviewQuestion}
            />
          )}
        </div>
      )}
    </section>
  );
}

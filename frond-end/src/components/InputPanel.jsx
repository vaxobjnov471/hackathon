import { useRef, useState } from 'react';
import {
  AlertCircle,
  BookText,
  Eraser,
  FileText,
  Loader2,
  Sparkles,
  UploadCloud,
  X,
} from 'lucide-react';
import { DIFFICULTY_OPTIONS, QUESTION_COUNT_OPTIONS } from '../data/sampleTopics';

const MAX_CHARS = 2000;
const MAX_FILE_BYTES = 10 * 1024 * 1024;
const ACCEPTED_EXT = ['.pdf', '.txt', '.docx', '.md'];

function formatBytes(bytes) {
  if (!bytes) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function InputPanel({
  topicText,
  onTopicTextChange,
  selectedFile,
  onSelectFile,
  questionCount,
  onQuestionCountChange,
  difficulty,
  onDifficultyChange,
  onGenerate,
  isGenerating,
  errorMessage,
  onError,
}) {
  const fileInputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const activeDifficulty = DIFFICULTY_OPTIONS.find((d) => d.id === difficulty);

  const validateAndAttachFile = (file) => {
    if (!file) return;
    const nameLower = (file.name || '').toLowerCase();
    const validExt = ACCEPTED_EXT.some((ext) => nameLower.endsWith(ext));

    if (!validExt) {
      onError?.('Noto‘g‘ri fayl formati. Faqat .pdf, .txt, .docx yoki .md fayl yuklang.');
      return;
    }

    if (file.size > MAX_FILE_BYTES) {
      onError?.('Fayl hajmi 10 MB dan oshmasligi kerak.');
      return;
    }

    onError?.('');
    onSelectFile(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (isGenerating) return;
    const droppedFile = e.dataTransfer?.files?.[0];
    validateAndAttachFile(droppedFile);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onGenerate();
  };

  return (
    <aside className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm shadow-slate-200/60 sm:p-6">
      <div className="mb-5 flex items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-bold text-slate-900">
            Mavzu va fayl yuklash
          </h2>
          <p className="mt-0.5 text-sm text-slate-500">
            Konspekt yozing yoki PDF / DOCX / TXT / MD fayl yuklang
          </p>
        </div>
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
          <BookText className="h-[18px] w-[18px]" />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* File Upload Dropzone */}
        <div>
          <span className="mb-2 block text-sm font-semibold text-slate-800">
            O‘quv fayli (ixtiyoriy)
          </span>

          {!selectedFile ? (
            <div
              onDragOver={(e) => {
                e.preventDefault();
                if (!isGenerating) setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              onClick={() => !isGenerating && fileInputRef.current?.click()}
              className={`group flex flex-col items-center justify-center rounded-2xl border-2 border-dashed px-4 py-4 text-center transition-all cursor-pointer ${
                isDragging
                  ? 'border-indigo-500 bg-indigo-50/70'
                  : 'border-slate-200 bg-slate-50/60 hover:border-indigo-300 hover:bg-indigo-50/30'
              }`}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-sm ring-1 ring-slate-200/80 transition-transform group-hover:scale-105">
                <UploadCloud className="h-5 w-5" />
              </div>
              <p className="mt-2 text-xs font-semibold text-slate-700">
                Faylni shu yerga tashlang yoki{' '}
                <span className="text-indigo-600 underline decoration-indigo-300 underline-offset-2">
                  tanlang
                </span>
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500">
                PDF, DOCX, TXT, MD • Maksimal 10 MB
              </p>
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.txt,.docx,.md"
                disabled={isGenerating}
                onChange={(e) => {
                  validateAndAttachFile(e.target.files?.[0]);
                  e.target.value = '';
                }}
                className="hidden"
              />
            </div>
          ) : (
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-indigo-200 bg-indigo-50/60 px-3.5 py-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white">
                  <FileText className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-slate-900">
                    {selectedFile.name}
                  </p>
                  <p className="text-[11px] text-slate-600">
                    {formatBytes(selectedFile.size)} • Tahlilga tayyor
                  </p>
                </div>
              </div>
              <button
                type="button"
                disabled={isGenerating}
                onClick={() => onSelectFile(null)}
                title="Faylni olib tashlash"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-white hover:text-rose-600 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        {/* Topic / Notes Textarea */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <label
              htmlFor="topic-textarea"
              className="text-sm font-semibold text-slate-800"
            >
              Mavzu yoki o‘quv konspekti
            </label>
            {topicText.trim().length > 0 && (
              <button
                type="button"
                onClick={() => onTopicTextChange('')}
                disabled={isGenerating}
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800 cursor-pointer"
              >
                <Eraser className="h-3.5 w-3.5" />
                Tozalash
              </button>
            )}
          </div>

          <textarea
            id="topic-textarea"
            rows={5}
            maxLength={MAX_CHARS}
            value={topicText}
            onChange={(e) => onTopicTextChange(e.target.value)}
            placeholder="Masalan: Python dasturlash tilida o‘zgaruvchilar, ro‘yxatlar va sikllar... Yoki dars konspektini shu yerga joylashtiring."
            className="w-full resize-y rounded-2xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 transition-all focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/10"
          />

          <div className="mt-1.5 flex items-center justify-between text-xs text-slate-500">
            <span>Fayl yuklansa, matn ixtiyoriy</span>
            <span
              className={`font-medium tabular-nums ${
                topicText.length > MAX_CHARS * 0.9 ? 'text-amber-600' : 'text-slate-500'
              }`}
            >
              {topicText.length} / {MAX_CHARS} belgi
            </span>
          </div>
        </div>

        {/* Question Count */}
        <div>
          <span className="mb-2 block text-sm font-semibold text-slate-800">
            Savollar soni
          </span>
          <div className="grid grid-cols-3 gap-2.5">
            {QUESTION_COUNT_OPTIONS.map((count) => {
              const selected = questionCount === count;
              return (
                <button
                  key={count}
                  type="button"
                  disabled={isGenerating}
                  onClick={() => onQuestionCountChange(count)}
                  className={`rounded-xl py-2.5 text-sm font-semibold transition-all cursor-pointer disabled:opacity-50 ${
                    selected
                      ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/20'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/50'
                  }`}
                >
                  {count} ta savol
                </button>
              );
            })}
          </div>
        </div>

        {/* Difficulty */}
        <div>
          <span className="mb-2 block text-sm font-semibold text-slate-800">
            Qiyinlik darajasi
          </span>
          <div className="grid grid-cols-3 gap-2.5">
            {DIFFICULTY_OPTIONS.map((option) => {
              const selected = difficulty === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  disabled={isGenerating}
                  onClick={() => onDifficultyChange(option.id)}
                  className={`rounded-xl py-2.5 text-sm font-semibold transition-all cursor-pointer disabled:opacity-50 ${
                    selected
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
          {activeDifficulty && (
            <p className="mt-2 text-xs text-slate-500">
              {activeDifficulty.description}
            </p>
          )}
        </div>

        {errorMessage && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-3 text-xs font-medium text-rose-700"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
            <span>{errorMessage}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={isGenerating}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-blue-600 px-5 py-3.5 text-sm font-semibold text-white shadow-md shadow-indigo-600/25 transition-all hover:from-indigo-700 hover:to-blue-700 focus:outline-none focus:ring-4 focus:ring-indigo-500/20 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
        >
          {isGenerating ? (
            <>
              <Loader2 className="h-[18px] w-[18px] animate-spin" />
              <span>Test yaratilmoqda...</span>
            </>
          ) : (
            <>
              <Sparkles className="h-[18px] w-[18px]" />
              <span>Test yaratish</span>
            </>
          )}
        </button>
      </form>
    </aside>
  );
}

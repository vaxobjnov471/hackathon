import { useEffect, useState } from 'react';
import Header from './components/Header';
import InputPanel from './components/InputPanel';
import TestPanel from './components/TestPanel';
import { SAMPLE_TOPICS } from './data/sampleTopics';
import { checkBackendHealth, generateTest } from './services/testGenerator';

const INITIAL_TOPIC = SAMPLE_TOPICS[0];
const INITIAL_COUNT = 5;
const INITIAL_DIFFICULTY = 'O‘rta';

function buildInitialQuiz(
  topic = INITIAL_TOPIC,
  count = INITIAL_COUNT,
  difficulty = INITIAL_DIFFICULTY
) {
  const priority = {
    [difficulty]: 0,
    'O‘rta': difficulty === 'O‘rta' ? 0 : 1,
    Oson: difficulty === 'Oson' ? 0 : 2,
    Qiyin: difficulty === 'Qiyin' ? 0 : 2,
  };
  const sorted = [...topic.questions].sort(
    (a, b) => (priority[a.difficulty] ?? 3) - (priority[b.difficulty] ?? 3)
  );
  return {
    topicTitle: topic.title,
    difficulty,
    count,
    source: 'curated',
    provider: 'curated',
    sourceSummary:
      'Python dasturlash tilining asosiy tushunchalari (o‘zgaruvchilar, ro‘yxatlar, kortejlar, lug‘atlar va sikllar) bo‘yicha namunaviy aqlli test yuklandi.',
    fileInfo: null,
    questions: sorted.slice(0, count),
  };
}

export default function App() {
  const [topicText, setTopicText] = useState(INITIAL_TOPIC.sampleNotes);
  const [selectedFile, setSelectedFile] = useState(null);
  const [activeSampleId, setActiveSampleId] = useState(INITIAL_TOPIC.id);
  const [questionCount, setQuestionCount] = useState(INITIAL_COUNT);
  const [difficulty, setDifficulty] = useState(INITIAL_DIFFICULTY);
  const [backendOnline, setBackendOnline] = useState(false);

  const [quiz, setQuiz] = useState(() => buildInitialQuiz());
  const [answers, setAnswers] = useState({});
  const [visibleHints, setVisibleHints] = useState({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [viewMode, setViewMode] = useState('single');
  const [showSummary, setShowSummary] = useState(false);

  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    let active = true;
    checkBackendHealth().then((ok) => {
      if (active) setBackendOnline(ok);
    });
    return () => {
      active = false;
    };
  }, []);

  const resetQuizProgress = () => {
    setAnswers({});
    setVisibleHints({});
    setCurrentIndex(0);
    setShowSummary(false);
  };

  const handleTopicTextChange = (value) => {
    setTopicText(value);
    setErrorMessage('');
    if (activeSampleId) {
      const currentSample = SAMPLE_TOPICS.find((t) => t.id === activeSampleId);
      if (!currentSample || currentSample.sampleNotes !== value) {
        setActiveSampleId(null);
      }
    }
  };

  const handleSelectSample = async (topic) => {
    setSelectedFile(null);
    setTopicText(topic.sampleNotes);
    setActiveSampleId(topic.id);
    setErrorMessage('');
    setIsGenerating(true);

    try {
      const result = await generateTest({
        topicText: topic.sampleNotes,
        file: null,
        count: questionCount,
        difficulty,
      });
      setQuiz(result);
      resetQuizProgress();
    } catch (err) {
      setErrorMessage(err.message || 'Test yaratishda xatolik yuz berdi.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleGenerate = async () => {
    if (!topicText.trim() && !selectedFile) {
      setErrorMessage(
        'Iltimos, avval mavzu nomini kiriting yoki .pdf, .txt, .docx, .md fayl yuklang.'
      );
      return;
    }

    setErrorMessage('');
    setIsGenerating(true);

    try {
      const result = await generateTest({
        topicText,
        file: selectedFile,
        count: questionCount,
        difficulty,
      });
      setQuiz(result);
      resetQuizProgress();
    } catch (err) {
      setErrorMessage(err.message || 'Test yaratishda kutilmagan xatolik yuz berdi.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSelectAnswer = (questionId, optionIndex) => {
    setAnswers((prev) => {
      if (prev[questionId] !== undefined) return prev;
      return { ...prev, [questionId]: optionIndex };
    });
  };

  const handleToggleHint = (questionId) => {
    setVisibleHints((prev) => ({
      ...prev,
      [questionId]: !prev[questionId],
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50/50 via-slate-50 to-slate-100/70 text-slate-900 flex flex-col">
      <Header
        activeSampleId={activeSampleId}
        onSelectSample={handleSelectSample}
        isGenerating={isGenerating}
        backendOnline={backendOnline}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <InputPanel
              topicText={topicText}
              onTopicTextChange={handleTopicTextChange}
              selectedFile={selectedFile}
              onSelectFile={setSelectedFile}
              questionCount={questionCount}
              onQuestionCountChange={setQuestionCount}
              difficulty={difficulty}
              onDifficultyChange={setDifficulty}
              onGenerate={handleGenerate}
              isGenerating={isGenerating}
              errorMessage={errorMessage}
              onError={setErrorMessage}
            />
          </div>

          <div className="lg:col-span-7">
            <TestPanel
              quiz={quiz}
              answers={answers}
              visibleHints={visibleHints}
              currentIndex={currentIndex}
              viewMode={viewMode}
              showSummary={showSummary}
              isGenerating={isGenerating}
              onSelectAnswer={handleSelectAnswer}
              onToggleHint={handleToggleHint}
              onChangeIndex={setCurrentIndex}
              onChangeViewMode={setViewMode}
              onShowSummary={setShowSummary}
              onRestart={resetQuizProgress}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

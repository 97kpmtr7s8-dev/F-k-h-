import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookmarkPlus,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  RotateCcw,
  Shuffle,
  XCircle,
} from 'lucide-react';
import { USUL_SOURCES } from '../data/usulAndKaideler';
import {
  drawRandomUsulQuestions,
  prepareDrawnQuestion,
  USUL_QUIZ_BANK,
  USUL_QUIZ_DIFFICULTIES,
  USUL_QUIZ_TOPICS,
  type DrawnUsulQuestion,
  type UsulQuizDifficulty,
  type UsulQuizTopic,
} from '../data/usulQuizBank';
import { GlossaryText } from './GlossaryText';

interface UsulBilgiSinamaPanelProps {
  onSelectUsulSource: (sourceId: string) => void;
  onOpenKaide?: (kaideId: string) => void;
  onSaveNoteToDefterim?: (title: string, content: string) => void;
}

interface AnswerRecord {
  drawn: DrawnUsulQuestion;
  selectedIndex: number;
  isCorrect: boolean;
}

interface PersistedQuizStats {
  totalAnswered: number;
  totalCorrect: number;
  bestStreak: number;
  byTopic: Record<UsulQuizTopic, { answered: number; correct: number }>;
}

const STATS_STORAGE_KEY = 'mizan_usul_quiz_stats_v1';
const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;
const ROUND_LENGTHS = [5, 10, 15] as const;

function createEmptyStats(): PersistedQuizStats {
  return {
    totalAnswered: 0,
    totalCorrect: 0,
    bestStreak: 0,
    byTopic: {
      'Edille-i Asliyye': { answered: 0, correct: 0 },
      'Kıyas Yöntemleri': { answered: 0, correct: 0 },
      'Edille-i Fer’iyye': { answered: 0, correct: 0 },
      'Mezhep Metodolojisi': { answered: 0, correct: 0 },
    },
  };
}

function readPersistedStats(): PersistedQuizStats {
  try {
    const raw = window.localStorage.getItem(STATS_STORAGE_KEY);
    if (!raw) return createEmptyStats();
    const parsed = JSON.parse(raw) as Partial<PersistedQuizStats>;
    const base = createEmptyStats();
    return {
      totalAnswered: typeof parsed.totalAnswered === 'number' ? parsed.totalAnswered : 0,
      totalCorrect: typeof parsed.totalCorrect === 'number' ? parsed.totalCorrect : 0,
      bestStreak: typeof parsed.bestStreak === 'number' ? parsed.bestStreak : 0,
      byTopic: {
        'Edille-i Asliyye': parsed.byTopic?.['Edille-i Asliyye'] ?? base.byTopic['Edille-i Asliyye'],
        'Kıyas Yöntemleri': parsed.byTopic?.['Kıyas Yöntemleri'] ?? base.byTopic['Kıyas Yöntemleri'],
        'Edille-i Fer’iyye':
          parsed.byTopic?.['Edille-i Fer’iyye'] ?? base.byTopic['Edille-i Fer’iyye'],
        'Mezhep Metodolojisi':
          parsed.byTopic?.['Mezhep Metodolojisi'] ?? base.byTopic['Mezhep Metodolojisi'],
      },
    };
  } catch {
    return createEmptyStats();
  }
}

const SOURCE_NAME_MAP = new Map(USUL_SOURCES.map((s) => [s.id, s.name]));

export function UsulBilgiSinamaPanel({
  onSelectUsulSource,
  onOpenKaide,
  onSaveNoteToDefterim,
}: UsulBilgiSinamaPanelProps) {
  const [topic, setTopic] = useState<'Tümü' | UsulQuizTopic>('Tümü');
  const [difficulty, setDifficulty] = useState<'Tümü' | UsulQuizDifficulty>('Tümü');
  const [roundSize, setRoundSize] = useState<number>(10);

  const [seenIds, setSeenIds] = useState<string[]>([]);
  const [deck, setDeck] = useState<DrawnUsulQuestion[]>(() =>
    drawRandomUsulQuestions({ topic: 'Tümü', difficulty: 'Tümü', count: 10 }),
  );
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [records, setRecords] = useState<AnswerRecord[]>([]);
  const [roundFinished, setRoundFinished] = useState<boolean>(false);
  const [isRetryMode, setIsRetryMode] = useState<boolean>(false);
  const [currentStreak, setCurrentStreak] = useState<number>(0);
  const [savedQuestionId, setSavedQuestionId] = useState<string | null>(null);
  const [cribOpen, setCribOpen] = useState<boolean>(false);

  const [stats, setStats] = useState<PersistedQuizStats>(() => readPersistedStats());

  useEffect(() => {
    try {
      window.localStorage.setItem(STATS_STORAGE_KEY, JSON.stringify(stats));
    } catch {
      // Ignore storage quota errors
    }
  }, [stats]);

  const matchingPoolCount = useMemo(
    () =>
      USUL_QUIZ_BANK.filter((q) => {
        if (topic !== 'Tümü' && q.topic !== topic) return false;
        if (difficulty !== 'Tümü' && q.difficulty !== difficulty) return false;
        return true;
      }).length,
    [topic, difficulty],
  );

  const startNewRound = useCallback(
    (
      nextTopic: 'Tümü' | UsulQuizTopic = topic,
      nextDifficulty: 'Tümü' | UsulQuizDifficulty = difficulty,
      nextSize: number = roundSize,
      exclude: string[] = seenIds,
    ) => {
      const drawn = drawRandomUsulQuestions({
        topic: nextTopic,
        difficulty: nextDifficulty,
        count: nextSize,
        excludeIds: exclude,
      });
      setDeck(drawn);
      setCurrentIndex(0);
      setSelectedIndex(null);
      setRecords([]);
      setRoundFinished(false);
      setIsRetryMode(false);
      setCurrentStreak(0);
      setSavedQuestionId(null);
    },
    [topic, difficulty, roundSize, seenIds],
  );

  const handleTopicChange = (nextTopic: 'Tümü' | UsulQuizTopic) => {
    setTopic(nextTopic);
    startNewRound(nextTopic, difficulty, roundSize, []);
  };

  const handleDifficultyChange = (nextDiff: 'Tümü' | UsulQuizDifficulty) => {
    setDifficulty(nextDiff);
    startNewRound(topic, nextDiff, roundSize, []);
  };

  const handleRoundSizeChange = (nextSize: number) => {
    setRoundSize(nextSize);
    startNewRound(topic, difficulty, nextSize, []);
  };

  const handleDrawSingleRandom = () => {
    const currentId = deck[currentIndex]?.question.id;
    const exclude = currentId ? [...seenIds, currentId] : seenIds;
    const drawn = drawRandomUsulQuestions({
      topic,
      difficulty,
      count: 1,
      excludeIds: exclude,
    });
    if (drawn.length === 0) return;
    setDeck(drawn);
    setCurrentIndex(0);
    setSelectedIndex(null);
    setRecords([]);
    setRoundFinished(false);
    setIsRetryMode(false);
    setSavedQuestionId(null);
  };

  const activeDrawn = deck[currentIndex] ?? null;

  const handleSelectOption = useCallback(
    (optIndex: number) => {
      if (!activeDrawn || selectedIndex !== null || roundFinished) return;
      const isCorrect = optIndex === activeDrawn.correctShuffledIndex;
      setSelectedIndex(optIndex);
      setRecords((prev) => [...prev, { drawn: activeDrawn, selectedIndex: optIndex, isCorrect }]);
      setSeenIds((prev) =>
        prev.includes(activeDrawn.question.id) ? prev : [...prev, activeDrawn.question.id],
      );

      const nextStreak = isCorrect ? currentStreak + 1 : 0;
      setCurrentStreak(nextStreak);

      setStats((prev) => {
        const qTopic = activeDrawn.question.topic;
        const topicStat = prev.byTopic[qTopic];
        return {
          totalAnswered: prev.totalAnswered + 1,
          totalCorrect: prev.totalCorrect + (isCorrect ? 1 : 0),
          bestStreak: Math.max(prev.bestStreak, nextStreak),
          byTopic: {
            ...prev.byTopic,
            [qTopic]: {
              answered: topicStat.answered + 1,
              correct: topicStat.correct + (isCorrect ? 1 : 0),
            },
          },
        };
      });
    },
    [activeDrawn, selectedIndex, roundFinished, currentStreak],
  );

  const handleAdvance = useCallback(() => {
    if (selectedIndex === null) return;
    if (currentIndex + 1 >= deck.length) {
      setRoundFinished(true);
    } else {
      setCurrentIndex((prev) => prev + 1);
      setSelectedIndex(null);
      setSavedQuestionId(null);
    }
  }, [selectedIndex, currentIndex, deck.length]);

  const handleRetryMissed = () => {
    const missed = records.filter((r) => !r.isCorrect).map((r) => prepareDrawnQuestion(r.drawn.question));
    if (missed.length === 0) return;
    setDeck(missed);
    setCurrentIndex(0);
    setSelectedIndex(null);
    setRecords([]);
    setRoundFinished(false);
    setIsRetryMode(true);
    setCurrentStreak(0);
    setSavedQuestionId(null);
  };

  // Keyboard shortcuts: 1-4 / A-D to select option, Enter to advance
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (roundFinished || !activeDrawn) return;

      if (selectedIndex === null) {
        const key = e.key.toLowerCase();
        const map: Record<string, number> = {
          '1': 0,
          a: 0,
          '2': 1,
          b: 1,
          '3': 2,
          c: 2,
          '4': 3,
          d: 3,
        };
        if (key in map && map[key] < activeDrawn.shuffledOptions.length) {
          e.preventDefault();
          handleSelectOption(map[key]);
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        handleAdvance();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [roundFinished, activeDrawn, selectedIndex, handleSelectOption, handleAdvance]);

  const roundCorrectCount = records.filter((r) => r.isCorrect).length;
  const roundWrongCount = records.length - roundCorrectCount;
  const roundAccuracy =
    records.length > 0 ? Math.round((roundCorrectCount / records.length) * 100) : 0;
  const overallAccuracy =
    stats.totalAnswered > 0 ? Math.round((stats.totalCorrect / stats.totalAnswered) * 100) : 0;

  const progressRatio =
    deck.length > 0
      ? roundFinished
        ? 1
        : (currentIndex + (selectedIndex !== null ? 1 : 0)) / deck.length
      : 0;

  const missedRecords = useMemo(() => records.filter((r) => !r.isCorrect), [records]);

  const roundTopicBreakdown = useMemo(() => {
    const map = new Map<UsulQuizTopic, { total: number; correct: number }>();
    for (const r of records) {
      const t = r.drawn.question.topic;
      const cur = map.get(t) ?? { total: 0, correct: 0 };
      cur.total += 1;
      if (r.isCorrect) cur.correct += 1;
      map.set(t, cur);
    }
    return Array.from(map.entries());
  }, [records]);

  const handleSaveCurrentExplanation = () => {
    if (!activeDrawn || !onSaveNoteToDefterim) return;
    const q = activeDrawn.question;
    const correctAnswer = activeDrawn.shuffledOptions[activeDrawn.correctShuffledIndex];
    const body = [
      `Konu: ${q.topic} (${q.difficulty})`,
      `Soru: ${q.prompt}`,
      `Doğru Yanıt: ${correctAnswer}`,
      `İlmî Şerh: ${q.explanation}`,
      `Kaynak: ${q.classicalReference}`,
    ].join('\n\n');
    onSaveNoteToDefterim(`Usûl Sınama Notu · ${q.topic}`, body);
    setSavedQuestionId(q.id);
  };

  return (
    <div className="space-y-8">
      {/* Section Header + Configuration Bar */}
      <section className="bg-white border border-[#E3DDD1] rounded-md p-5 sm:p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-[#EFEAE0]">
          <div>
            <p className="text-xs font-medium text-[#57534E]">
              Edille-i Şer’iyye ve Kıyas Yöntemleri · İnteraktif Pekiştirme
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-[#1C1917]">
              Usûl Bilgi Sınama
            </h2>
            <p className="mt-1.5 text-sm text-[#57534E] max-w-2xl leading-relaxed">
              Kitâb, Sünnet, İcmâ, Kıyas rükünleri, mesâlikü’l-ille (sebr ve taksîm, deverân,
              tenkîh/tahkîku’l-menât) ve fer’î deliller üzerine rastgele çekilen ilmî sorularla
              bilginizi ölçün; her sorunun ardından klasik kaynak şerhini inceleyin.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleDrawSingleRandom}
              disabled={matchingPoolCount === 0}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#1C1917] bg-[#F9F7F2] hover:bg-[#F1EDE4] border border-[#D6CEBE] rounded-md transition-colors disabled:opacity-40 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5 text-[#1E3A5F]" aria-hidden="true" />
              <span>Rastgele Tek Soru</span>
            </button>
            <button
              type="button"
              onClick={() => startNewRound(topic, difficulty, roundSize, seenIds)}
              disabled={matchingPoolCount === 0}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors disabled:opacity-40 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Yeni Rastgele Tur</span>
            </button>
          </div>
        </div>

        {/* Topic & Difficulty Controls */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Konu filtresi">
            {USUL_QUIZ_TOPICS.map((t) => {
              const active = topic === t;
              return (
                <button
                  key={t}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleTopicChange(t)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#14532D] text-white border-[#14532D]'
                      : 'bg-[#FAF8F3] text-[#44403C] border-[#E3DDD1] hover:border-[#14532D] hover:text-[#14532D]'
                  }`}
                >
                  {t === 'Tümü' ? 'Karma (Tümü)' : t}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Difficulty */}
            <div className="inline-flex items-center p-0.5 bg-[#F1EDE4] border border-[#E3DDD1] rounded-md">
              {USUL_QUIZ_DIFFICULTIES.map((diff) => (
                <button
                  key={diff}
                  type="button"
                  aria-pressed={difficulty === diff}
                  onClick={() => handleDifficultyChange(diff)}
                  className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    difficulty === diff
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {diff === 'Tümü' ? 'Tüm Seviyeler' : diff}
                </button>
              ))}
            </div>

            {/* Round length */}
            <div className="inline-flex items-center p-0.5 bg-[#F1EDE4] border border-[#E3DDD1] rounded-md">
              {ROUND_LENGTHS.map((len) => (
                <button
                  key={len}
                  type="button"
                  aria-pressed={roundSize === len}
                  onClick={() => handleRoundSizeChange(len)}
                  className={`px-2.5 py-1 text-[11px] font-mono tabular-nums font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    roundSize === len
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {len} Soru
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Two-Zone Educational Layout (8 cols interactive stage + 4 cols study deck) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left/Main Interactive Quiz Stage (8 cols) */}
        <div className="lg:col-span-8">
          {deck.length === 0 ? (
            <div className="bg-white border border-[#E3DDD1] rounded-md p-8 text-center space-y-4">
              <p className="font-serif text-xl font-semibold text-[#1C1917]">
                Seçilen filtre kombinasyonunda soru bulunamadı.
              </p>
              <p className="text-sm text-[#57534E]">
                Seviye filtresini “Tüm Seviyeler” olarak genişleterek bu alandaki bütün soruları
                görebilirsiniz.
              </p>
              <button
                type="button"
                onClick={() => {
                  setDifficulty('Tümü');
                  startNewRound(topic, 'Tümü', roundSize, []);
                }}
                className="px-4 py-2 text-xs font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md cursor-pointer"
              >
                Seviye Filtresini Temizle
              </button>
            </div>
          ) : roundFinished ? (
            /* ==================== END OF ROUND SUMMARY ==================== */
            <section className="bg-white border border-[#E3DDD1] rounded-md p-6 sm:p-8 space-y-7">
              <div className="pb-5 border-b border-[#EFEAE0] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#14532D]">
                    {isRetryMode ? 'Yanlış Sorular Tekrar Turu Tamamlandı' : 'Tur Değerlendirmesi'}
                  </p>
                  <h3 className="mt-1 font-serif text-3xl font-semibold text-[#1C1917]">
                    {roundCorrectCount} / {records.length} Doğru Yanıt
                  </h3>
                  <p className="mt-1 text-sm text-[#57534E]">
                    {roundAccuracy >= 85
                      ? 'Üst düzey hâkimiyet — edille-i şer’iyye ve kıyas metodolojisinde güçlü bir kavrayış sergilediniz.'
                      : roundAccuracy >= 60
                        ? 'İyi düzeyde ilerleme — kaçırdığınız incelikleri aşağıdaki şerhlerden tekrar ederek pekiştirebilirsiniz.'
                        : 'Temel kavramları pekiştirme fırsatı — özellikle yanlış yanıtlanan delil ve illet kurallarını inceleyin.'}
                  </p>
                </div>

                <div className="text-left sm:text-right shrink-0">
                  <span className="block font-mono text-4xl font-semibold text-[#14532D] tabular-nums">
                    %{roundAccuracy}
                  </span>
                  <span className="text-xs text-[#78716C]">Tur Başarı Oranı</span>
                </div>
              </div>

              {/* Per-Topic Breakdown for This Round */}
              {roundTopicBreakdown.length > 0 && (
                <div>
                  <h4 className="font-serif text-lg font-semibold text-[#1C1917] mb-3">
                    Konu Bazlı Dağılım
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {roundTopicBreakdown.map(([tName, tData]) => {
                      const ratio = tData.total > 0 ? tData.correct / tData.total : 0;
                      const pct = Math.round(ratio * 100);
                      return (
                        <div
                          key={tName}
                          className="p-3.5 bg-[#FAF8F3] border border-[#E3DDD1] rounded-md"
                        >
                          <div className="flex items-baseline justify-between gap-2 text-xs mb-2">
                            <span className="font-medium text-[#1C1917]">{tName}</span>
                            <span className="font-mono tabular-nums text-[#57534E]">
                              {tData.correct}/{tData.total} (%{pct})
                            </span>
                          </div>
                          <div className="h-1.5 w-full bg-[#E3DDD1] rounded-sm overflow-hidden">
                            <div
                              className="h-full bg-[#14532D] origin-left transition-transform duration-200"
                              style={{ transform: `scaleX(${ratio})` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Missed Questions Review */}
              {missedRecords.length > 0 && (
                <div className="pt-2 space-y-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <h4 className="font-serif text-lg font-semibold text-[#1C1917]">
                      Tekrar Edilmesi Önerilen Sorular ({missedRecords.length})
                    </h4>
                  </div>

                  <ul className="space-y-3">
                    {missedRecords.map((rec) => {
                      const q = rec.drawn.question;
                      const chosen = rec.drawn.shuffledOptions[rec.selectedIndex];
                      const correct = rec.drawn.shuffledOptions[rec.drawn.correctShuffledIndex];
                      return (
                        <li
                          key={q.id}
                          className="p-4 bg-[#FAF8F3] border border-[#E3DDD1] rounded-md space-y-2.5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#78716C]">
                            <span>
                              {q.topic} · {q.difficulty}
                            </span>
                            {q.arabicTerm && (
                              <span dir="rtl" lang="ar" className="font-serif text-sm text-[#57534E]">
                                {q.arabicTerm}
                              </span>
                            )}
                          </div>
                          <p className="font-serif text-base font-semibold text-[#1C1917] leading-snug">
                            <GlossaryText text={q.prompt} />
                          </p>
                          <div className="text-xs space-y-1">
                            <p className="text-[#9A3412]">
                              <span className="font-semibold">Sizin Seçiminiz: </span>
                              {chosen}
                            </p>
                            <p className="text-[#14532D]">
                              <span className="font-semibold">Doğru Yanıt: </span>
                              {correct}
                            </p>
                          </div>
                          <p className="text-xs text-[#44403C] leading-relaxed pt-1 border-t border-[#E8E2D6]">
                            <GlossaryText text={q.explanation} />
                          </p>
                          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px]">
                            <span className="font-serif italic text-[#78716C]">
                              Kaynak: {q.classicalReference}
                            </span>
                            {q.relatedSourceId && (
                              <button
                                type="button"
                                onClick={() => onSelectUsulSource(q.relatedSourceId!)}
                                className="inline-flex items-center gap-1 font-medium text-[#1E3A5F] hover:underline cursor-pointer whitespace-nowrap"
                              >
                                <span>
                                  {SOURCE_NAME_MAP.get(q.relatedSourceId) ?? 'İlgili Delil'} İncele
                                </span>
                                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                              </button>
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              {/* End Actions */}
              <div className="pt-4 border-t border-[#EFEAE0] flex flex-wrap items-center gap-3">
                {missedRecords.length > 0 && (
                  <button
                    type="button"
                    onClick={handleRetryMissed}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-[#9A3412] bg-[#FAF8F3] hover:bg-[#F1EDE4] border border-[#9A3412]/35 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Yanlışları Tekrarla ({missedRecords.length})</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => startNewRound(topic, difficulty, roundSize, seenIds)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Shuffle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Yeni Rastgele Tur Başlat</span>
                </button>
              </div>
            </section>
          ) : (
            /* ==================== ACTIVE QUESTION CARD ==================== */
            activeDrawn && (
              <section className="bg-white border border-[#E3DDD1] rounded-md p-6 sm:p-8 space-y-6">
                {/* Progress & Metadata Header */}
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-3 text-xs text-[#57534E] mb-3">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="font-mono font-semibold text-[#14532D] tabular-nums">
                        Soru {String(currentIndex + 1).padStart(2, '0')} /{' '}
                        {String(deck.length).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-[#1C1917]">
                        {activeDrawn.question.topic}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{activeDrawn.question.difficulty}</span>
                      {isRetryMode && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#9A3412] font-medium">Tekrar Modu</span>
                        </>
                      )}
                    </div>

                    {activeDrawn.question.arabicTerm && (
                      <span
                        dir="rtl"
                        lang="ar"
                        className="font-serif text-lg text-[#57534E] shrink-0"
                      >
                        {activeDrawn.question.arabicTerm}
                      </span>
                    )}
                  </div>

                  {/* Thin Hairline Progress Track (Compositor-only scaleX) */}
                  <div
                    className="h-1 w-full bg-[#EFEAE0] rounded-sm overflow-hidden"
                    aria-hidden="true"
                  >
                    <div
                      className="h-full bg-[#14532D] origin-left transition-transform duration-200"
                      style={{ transform: `scaleX(${progressRatio})` }}
                    />
                  </div>
                </div>

                {/* Question Prompt */}
                <h3 className="font-serif text-xl sm:text-[24px] font-semibold text-[#1C1917] leading-[1.42] headline-balance">
                  <GlossaryText text={activeDrawn.question.prompt} />
                </h3>

                {/* 4 Answer Choices */}
                <div className="space-y-2.5" role="radiogroup" aria-label="Cevap seçenekleri">
                  {activeDrawn.shuffledOptions.map((optionText, idx) => {
                    const isAnswered = selectedIndex !== null;
                    const isChosen = selectedIndex === idx;
                    const isCorrectOption = idx === activeDrawn.correctShuffledIndex;

                    let cardClasses =
                      'bg-[#FAF8F3] border-[#E3DDD1] text-[#1C1917] hover:border-[#14532D] hover:bg-white';
                    let letterClasses = 'bg-white border-[#D6CEBE] text-[#57534E]';

                    if (isAnswered) {
                      if (isCorrectOption) {
                        cardClasses = 'bg-[#14532D]/[0.06] border-[#14532D] text-[#1C1917]';
                        letterClasses = 'bg-[#14532D] border-[#14532D] text-white';
                      } else if (isChosen && !isCorrectOption) {
                        cardClasses = 'bg-[#9A3412]/[0.06] border-[#9A3412] text-[#1C1917]';
                        letterClasses = 'bg-[#9A3412] border-[#9A3412] text-white';
                      } else {
                        cardClasses = 'bg-[#FAF8F3]/60 border-[#EFEAE0] text-[#78716C]';
                        letterClasses = 'bg-[#F1EDE4] border-[#E3DDD1] text-[#A8A29E]';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        role="radio"
                        aria-checked={isChosen}
                        disabled={isAnswered}
                        onClick={() => handleSelectOption(idx)}
                        className={`w-full text-left p-4 rounded-md border transition-colors flex items-start gap-3.5 min-h-[52px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] ${cardClasses} ${
                          isAnswered ? 'cursor-default' : 'cursor-pointer'
                        }`}
                      >
                        <span
                          className={`w-7 h-7 rounded border font-mono text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5 transition-colors ${letterClasses}`}
                        >
                          {OPTION_LETTERS[idx]}
                        </span>

                        <span className="flex-1 text-sm sm:text-[15px] leading-relaxed">
                          {optionText}
                        </span>

                        {isAnswered && isCorrectOption && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#14532D] shrink-0 whitespace-nowrap mt-0.5">
                            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                            <span>Doğru</span>
                          </span>
                        )}
                        {isAnswered && isChosen && !isCorrectOption && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#9A3412] shrink-0 whitespace-nowrap mt-0.5">
                            <XCircle className="w-4 h-4" aria-hidden="true" />
                            <span>Seçiminiz</span>
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Keyboard Hint (before answering) */}
                {selectedIndex === null && (
                  <p className="text-[11px] text-[#78716C]">
                    Klavye kısayolu: Seçim için <span className="font-mono">A–D</span> veya{' '}
                    <span className="font-mono">1–4</span> tuşlarını kullanabilirsiniz.
                  </p>
                )}

                {/* Immediate Scholarly Explanation Panel (after answering) */}
                {selectedIndex !== null && (() => {
                  const isCorrect = selectedIndex === activeDrawn.correctShuffledIndex;
                  const q = activeDrawn.question;
                  const sourceName = q.relatedSourceId
                    ? SOURCE_NAME_MAP.get(q.relatedSourceId)
                    : undefined;

                  return (
                    <div
                      role="status"
                      className={`p-5 rounded-md border space-y-3.5 ${
                        isCorrect
                          ? 'bg-[#14532D]/[0.04] border-[#14532D]/30'
                          : 'bg-[#9A3412]/[0.04] border-[#9A3412]/30'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="inline-flex items-center gap-2">
                          {isCorrect ? (
                            <CheckCircle2
                              className="w-4 h-4 text-[#14532D] shrink-0"
                              aria-hidden="true"
                            />
                          ) : (
                            <XCircle
                              className="w-4 h-4 text-[#9A3412] shrink-0"
                              aria-hidden="true"
                            />
                          )}
                          <span
                            className={`text-sm font-semibold ${
                              isCorrect ? 'text-[#14532D]' : 'text-[#9A3412]'
                            }`}
                          >
                            {isCorrect ? 'Doğru Yanıt · İlmî Şerh' : 'Yanlış Yanıt · Doğru Gerekçe'}
                          </span>
                        </div>
                        <span className="font-serif italic text-xs text-[#57534E]">
                          {q.classicalReference}
                        </span>
                      </div>

                      <p className="text-sm text-[#292524] leading-[1.72]">
                        <GlossaryText text={q.explanation} />
                      </p>

                      {/* Cross-links & Next CTA */}
                      <div className="pt-3 border-t border-[#E3DDD1] flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2">
                          {q.relatedSourceId && (
                            <button
                              type="button"
                              onClick={() => onSelectUsulSource(q.relatedSourceId!)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#1E3A5F] bg-white border border-[#1E3A5F]/25 hover:border-[#1E3A5F] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{sourceName ?? 'İlgili Delil'} İncele</span>
                            </button>
                          )}

                          {q.relatedKaideId && onOpenKaide && (
                            <button
                              type="button"
                              onClick={() => onOpenKaide(q.relatedKaideId!)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#14532D] bg-white border border-[#14532D]/25 hover:border-[#14532D] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              <span>İlgili Mecelle Kaidesi</span>
                              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          )}

                          {onSaveNoteToDefterim && (
                            <button
                              type="button"
                              onClick={handleSaveCurrentExplanation}
                              disabled={savedQuestionId === q.id}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#44403C] bg-white border border-[#D6CEBE] hover:border-[#1C1917] disabled:text-[#14532D] disabled:border-[#14532D]/30 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              {savedQuestionId === q.id ? (
                                <>
                                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>Deftere Kaydedildi</span>
                                </>
                              ) : (
                                <>
                                  <BookmarkPlus className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>Defterime Kaydet</span>
                                </>
                              )}
                            </button>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={handleAdvance}
                          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#1C1917] hover:bg-[#14532D] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>
                            {currentIndex + 1 >= deck.length ? 'Tur Sonucunu Gör' : 'Sonraki Soru'}
                          </span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  );
                })()}
              </section>
            )
          )}
        </div>

        {/* Right Study & Progress Deck (4 cols) */}
        <aside className="lg:col-span-4 space-y-6">
          {/* Live Round Scorecard */}
          <div className="bg-white border border-[#E3DDD1] rounded-md p-5">
            <div className="pb-3 border-b border-[#EFEAE0] flex items-baseline justify-between gap-2">
              <h3 className="font-serif text-lg font-semibold text-[#1C1917]">Anlık Tur Durumu</h3>
              <span className="font-mono text-xs text-[#78716C] tabular-nums">
                Havuz: {matchingPoolCount} soru
              </span>
            </div>

            <dl className="mt-3 divide-y divide-[#EFEAE0] text-sm">
              <div className="py-2 flex items-baseline justify-between gap-4">
                <dt className="text-[#57534E]">Doğru Yanıt</dt>
                <dd className="font-mono font-semibold text-[#14532D] tabular-nums">
                  {roundCorrectCount}
                </dd>
              </div>
              <div className="py-2 flex items-baseline justify-between gap-4">
                <dt className="text-[#57534E]">Yanlış Yanıt</dt>
                <dd className="font-mono font-semibold text-[#9A3412] tabular-nums">
                  {roundWrongCount}
                </dd>
              </div>
              <div className="py-2 flex items-baseline justify-between gap-4">
                <dt className="text-[#57534E]">Kesintisiz Doğru Serisi</dt>
                <dd className="font-mono font-semibold text-[#1E3A5F] tabular-nums">
                  {currentStreak}
                </dd>
              </div>
              <div className="py-2 flex items-baseline justify-between gap-4">
                <dt className="text-[#57534E]">Kalan Soru</dt>
                <dd className="font-mono text-[#1C1917] tabular-nums">
                  {roundFinished ? 0 : Math.max(0, deck.length - records.length)}
                </dd>
              </div>
            </dl>
          </div>

          {/* Persistent Cumulative Mastery Record */}
          <div className="bg-white border border-[#E3DDD1] rounded-md p-5">
            <div className="pb-3 border-b border-[#EFEAE0] flex items-baseline justify-between gap-2">
              <h3 className="font-serif text-lg font-semibold text-[#1C1917]">Çalışma Kaydınız</h3>
              {stats.totalAnswered > 0 && (
                <button
                  type="button"
                  onClick={() => setStats(createEmptyStats())}
                  className="text-[11px] font-medium text-[#78716C] hover:text-[#9A3412] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Sıfırla
                </button>
              )}
            </div>

            {stats.totalAnswered === 0 ? (
              <p className="mt-3 text-xs text-[#57534E] leading-relaxed">
                İlk soruyu yanıtladığınızda konu bazlı başarı dağılımınız tarayıcınızda saklanarak
                eksik olduğunuz usûl başlıklarını takip etmenize yardımcı olur.
              </p>
            ) : (
              <div className="mt-3 space-y-4">
                <div className="grid grid-cols-3 gap-2 text-center pb-3 border-b border-[#EFEAE0]">
                  <div>
                    <span className="block font-mono text-lg font-semibold text-[#1C1917] tabular-nums">
                      {stats.totalAnswered}
                    </span>
                    <span className="text-[11px] text-[#78716C]">Çözülen</span>
                  </div>
                  <div>
                    <span className="block font-mono text-lg font-semibold text-[#14532D] tabular-nums">
                      %{overallAccuracy}
                    </span>
                    <span className="text-[11px] text-[#78716C]">Başarı</span>
                  </div>
                  <div>
                    <span className="block font-mono text-lg font-semibold text-[#1E3A5F] tabular-nums">
                      {stats.bestStreak}
                    </span>
                    <span className="text-[11px] text-[#78716C]">En İyi Seri</span>
                  </div>
                </div>

                <ul className="space-y-2.5">
                  {(Object.keys(stats.byTopic) as UsulQuizTopic[]).map((tName) => {
                    const entry = stats.byTopic[tName];
                    const ratio = entry.answered > 0 ? entry.correct / entry.answered : 0;
                    const pct = entry.answered > 0 ? Math.round(ratio * 100) : null;
                    return (
                      <li key={tName} className="space-y-1">
                        <div className="flex items-baseline justify-between gap-2 text-xs">
                          <span className="text-[#44403C] truncate">{tName}</span>
                          <span className="font-mono text-[11px] text-[#78716C] tabular-nums shrink-0">
                            {pct !== null ? `${entry.correct}/${entry.answered} (%${pct})` : '—'}
                          </span>
                        </div>
                        <div className="h-1 w-full bg-[#EFEAE0] rounded-sm overflow-hidden">
                          <div
                            className="h-full bg-[#14532D] origin-left transition-transform duration-200"
                            style={{ transform: `scaleX(${ratio})` }}
                          />
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>

          {/* Collapsible Study Reference Card (Collapsed by default so it never spoils answers) */}
          <div className="bg-[#FAF8F3] border border-[#E3DDD1] rounded-md overflow-hidden">
            <button
              type="button"
              aria-expanded={cribOpen}
              onClick={() => setCribOpen((prev) => !prev)}
              className="w-full px-5 py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer hover:bg-[#F1EDE4]/60 transition-colors"
            >
              <div>
                <span className="block font-serif text-base font-semibold text-[#1C1917]">
                  Kıyas ve Edille Hızlı Özeti
                </span>
                <span className="block text-[11px] text-[#78716C]">
                  {cribOpen ? 'Çalışma kartını kapat' : 'Tekrar için aç (rükünler ve mesâlikü’l-ille)'}
                </span>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-[#57534E] shrink-0 transition-transform duration-150 ${
                  cribOpen ? 'rotate-180 text-[#14532D]' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {cribOpen && (
              <div className="px-5 pb-5 pt-2 border-t border-[#E3DDD1] space-y-4 text-xs text-[#44403C] leading-relaxed">
                <div>
                  <h4 className="font-semibold text-[#1C1917] mb-1">Kıyasın Dört Rüknü</h4>
                  <p>
                    1. <strong>Asl</strong> (nassla sabit mesele) · 2. <strong>Fer’</strong> (yeni
                    mesele) · 3. <strong>Aslın Hükmü</strong> · 4. <strong>İllet</strong> (zâhir,
                    munzabit, münasip ve müteaddî ortak gerekçe).
                  </p>
                </div>
                <div className="pt-2.5 border-t border-[#E8E2D6]">
                  <h4 className="font-semibold text-[#1C1917] mb-1">
                    Başlıca Mesâlikü’l-İlle (İllet Tespiti)
                  </h4>
                  <ul className="space-y-1">
                    <li>
                      <strong>Tahrîcü’l-menât:</strong> Nassta açıkça geçmeyen illeti içtihatla
                      çıkarma.
                    </li>
                    <li>
                      <strong>Tenkîhu’l-menât:</strong> İlgisiz vasıfları ayıklayıp gerçek illeti
                      saflaştırma.
                    </li>
                    <li>
                      <strong>Tahkîku’l-menât:</strong> Bilinen illetin yeni olayda bulunduğunu
                      doğrulama.
                    </li>
                    <li>
                      <strong>Sebr ve Taksîm:</strong> Aday vasıfları sıralayıp geçersizleri eleme.
                    </li>
                    <li>
                      <strong>Deverân:</strong> İlletin varlığıyla hükmün var, yokluğuyla yok
                      olması.
                    </li>
                  </ul>
                </div>
                <div className="pt-2.5 border-t border-[#E8E2D6]">
                  <h4 className="font-semibold text-[#1C1917] mb-1">Edille-i Şer’iyye Tasnifi</h4>
                  <p>
                    <strong>Aslî:</strong> Kitâb, Sünnet, İcmâ, Kıyas.{' '}
                    <strong>Fer’î:</strong> İstihsan, Mesâlih-i Mürsele, Örf, Sedd-i Zerâi’,
                    İstishâb.
                  </p>
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}

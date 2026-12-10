import React, { useState } from 'react';
import { AnimatePresence, motion, PanInfo } from 'motion/react';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  FlaskConical,
  HelpCircle,
  Scale,
  XCircle,
} from 'lucide-react';
import {
  KNOWLEDGE_FORMS,
  RESEARCH_COMPARISON,
  SOCIETY_COMPARISON,
  TIMELINE_ERAS,
} from '../data/scitechData';
import { BadgeId } from '../types/scitech';

interface ModuleKnowledgeProps {
  awardAction: (actionId: string, xpAmount: number, label: string) => void;
  unlockBadge: (badgeId: BadgeId) => void;
  completedActions: string[];
}

export const ModuleKnowledge: React.FC<ModuleKnowledgeProps> = ({
  awardAction,
  unlockBadge,
  completedActions,
}) => {
  const [cardIndex, setCardIndex] = useState(0);
  const [showDetails, setShowDetails] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [selectedEraId, setSelectedEraId] = useState<string>(TIMELINE_ERAS[0].id);
  const [comparatorMode, setComparatorMode] = useState<'research' | 'society'>('research');
  const [mobilePerspective, setMobilePerspective] = useState<'left' | 'right'>('right');

  const currentCard = KNOWLEDGE_FORMS[cardIndex];
  const selectedAnswer = selectedAnswers[currentCard.id];
  const isQuizAnswered = selectedAnswer !== undefined;
  const isQuizCorrect = selectedAnswer === currentCard.quiz.correctIndex;

  const solvedQuizCount = KNOWLEDGE_FORMS.filter(
    (card) => completedActions.includes(`quiz_${card.id}`)
  ).length;

  const handleNextCard = () => {
    setShowDetails(false);
    setCardIndex((prev) => (prev + 1) % KNOWLEDGE_FORMS.length);
  };

  const handlePrevCard = () => {
    setShowDetails(false);
    setCardIndex((prev) => (prev - 1 + KNOWLEDGE_FORMS.length) % KNOWLEDGE_FORMS.length);
  };

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -55 || info.velocity.x < -300) {
      handleNextCard();
    } else if (info.offset.x > 55 || info.velocity.x > 300) {
      handlePrevCard();
    }
  };

  const handleAnswerQuiz = (optionIndex: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [currentCard.id]: optionIndex }));
    if (optionIndex === currentCard.quiz.correctIndex) {
      const actionKey = `quiz_${currentCard.id}`;
      awardAction(actionKey, 25, `Quiz dominado: ${currentCard.title}`);
      const nextSolved = new Set([
        ...completedActions.filter((a) => a.startsWith('quiz_')),
        actionKey,
      ]);
      if (nextSolved.size >= KNOWLEDGE_FORMS.length) {
        unlockBadge('explorador');
      }
    }
  };

  const handleSelectEra = (eraId: string) => {
    setSelectedEraId(eraId);
    awardAction(`era_${eraId}`, 10, 'Hito histórico explorado');
  };

  const activeEra = TIMELINE_ERAS.find((e) => e.id === selectedEraId) ?? TIMELINE_ERAS[0];
  const comparisonRows = comparatorMode === 'research' ? RESEARCH_COMPARISON : SOCIETY_COMPARISON;

  const accentBorderMap: Record<typeof currentCard.accentColor, string> = {
    amber: 'border-amber-500/40',
    sky: 'border-sky-500/40',
    cyan: 'border-cyan-500/40',
    emerald: 'border-emerald-500/40',
  };

  const accentTextMap: Record<typeof currentCard.accentColor, string> = {
    amber: 'text-amber-400',
    sky: 'text-sky-400',
    cyan: 'text-cyan-400',
    emerald: 'text-emerald-400',
  };

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-cyan-400">Módulo 1 · Teoría Interactiva</p>
          <h2 className="text-2xl font-bold tracking-tight text-white [text-wrap:balance]">
            Explorador del Conocimiento y la Ciencia
          </h2>
        </div>
        <p className="font-mono-tabular text-xs text-slate-400">
          Quices superados: <span className="font-semibold text-emerald-400">{solvedQuizCount}/4</span>
        </p>
      </div>

      {/* Bento Grid: Swipe Cards + Timeline on Desktop, Stacked cleanly on Mobile */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* 1. Swipe Cards Deck (4 Forms of Knowledge) */}
        <section
          aria-label="Tarjetas deslizables de formas de conocimiento"
          className="rounded-3xl border border-slate-800 bg-slate-900/90 p-4 sm:p-5 lg:col-span-7"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Compass className="h-5 w-5 text-cyan-400" aria-hidden="true" />
              <h3 className="text-base font-semibold text-white">4 Formas de Conocimiento</h3>
            </div>
            <span className="font-mono-tabular text-xs text-slate-400">
              {cardIndex + 1} / {KNOWLEDGE_FORMS.length} · Desliza o toca
            </span>
          </div>

          <div className="relative mt-4 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentCard.id}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragEnd={handleDragEnd}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className={`cursor-grab touch-pan-y rounded-2xl border bg-slate-950/75 p-4 active:cursor-grabbing sm:p-5 ${accentBorderMap[currentCard.accentColor]}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className={`text-xs font-medium ${accentTextMap[currentCard.accentColor]}`}>
                      {currentCard.tagline}
                    </p>
                    <h4 className="mt-1 text-xl font-bold text-white">{currentCard.title}</h4>
                  </div>
                  {completedActions.includes(`quiz_${currentCard.id}`) && (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-400">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      <span>Superado</span>
                    </span>
                  )}
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-300">{currentCard.summary}</p>

                <ul className="mt-3 space-y-1.5 text-xs text-slate-400">
                  {currentCard.characteristics.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className={`mt-1 text-[10px] ${accentTextMap[currentCard.accentColor]}`} aria-hidden="true">
                        ▸
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => setShowDetails((prev) => !prev)}
                  className="mt-4 flex min-h-[44px] w-full items-center justify-between rounded-xl border border-slate-700/80 bg-slate-900 px-4 py-2.5 text-left text-xs font-semibold text-cyan-300 transition-colors hover:bg-slate-800"
                >
                  <span className="flex items-center gap-2">
                    <HelpCircle className="h-4 w-4" aria-hidden="true" />
                    <span>{showDetails ? 'Ocultar ejemplos y mini-quiz' : 'Tocar para ver ejemplos reales y mini-quiz'}</span>
                  </span>
                  <ChevronRight
                    className={`h-4 w-4 transition-transform duration-200 ${showDetails ? 'rotate-90' : ''}`}
                    aria-hidden="true"
                  />
                </button>

                {showDetails && (
                  <div className="mt-4 space-y-4 border-t border-slate-800 pt-4">
                    <div>
                      <h5 className="text-xs font-semibold text-slate-200">Ejemplos de la vida real</h5>
                      <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-300">
                        {currentCard.realExamples.map((example) => (
                          <li key={example} className="flex items-start gap-2">
                            <BookOpen className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
                            <span>{example}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-3.5">
                      <p className="text-xs font-semibold text-amber-400">Mini-Quiz · +25 XP</p>
                      <p className="mt-1 text-sm font-medium text-white">{currentCard.quiz.question}</p>
                      <div className="mt-3 space-y-2">
                        {currentCard.quiz.options.map((opt, idx) => {
                          const isSelected = selectedAnswer === idx;
                          const isCorrectOption = idx === currentCard.quiz.correctIndex;
                          let optionStyle =
                            'border-slate-700 bg-slate-950/60 text-slate-200 hover:border-cyan-500/60';
                          if (isQuizAnswered) {
                            if (isCorrectOption) {
                              optionStyle = 'border-emerald-500/70 bg-emerald-950/40 text-emerald-200';
                            } else if (isSelected) {
                              optionStyle = 'border-rose-500/70 bg-rose-950/40 text-rose-200';
                            } else {
                              optionStyle = 'border-slate-800 bg-slate-950/40 text-slate-500';
                            }
                          }
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => handleAnswerQuiz(idx)}
                              className={`flex min-h-[44px] w-full items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left text-xs transition-colors ${optionStyle}`}
                            >
                              <span>{opt}</span>
                              {isQuizAnswered && isCorrectOption && (
                                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                              )}
                              {isQuizAnswered && isSelected && !isCorrectOption && (
                                <XCircle className="h-4 w-4 shrink-0 text-rose-400" aria-hidden="true" />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {isQuizAnswered && (
                        <p
                          className={`mt-3 text-xs leading-relaxed ${
                            isQuizCorrect ? 'text-emerald-300' : 'text-amber-300'
                          }`}
                        >
                          {isQuizCorrect ? '¡Correcto! ' : 'Revisa este criterio: '}
                          {currentCard.quiz.explanation}
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Card Navigation Footer */}
          <div className="mt-4 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={handlePrevCard}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/80 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-800"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>Anterior</span>
            </button>

            <div className="flex items-center gap-2" role="tablist" aria-label="Seleccionar forma de conocimiento">
              {KNOWLEDGE_FORMS.map((card, idx) => (
                <button
                  key={card.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === cardIndex}
                  aria-label={card.title}
                  onClick={() => {
                    setShowDetails(false);
                    setCardIndex(idx);
                  }}
                  className={`h-2.5 rounded-full transition-all ${
                    idx === cardIndex ? 'w-7 bg-cyan-400' : 'w-2.5 bg-slate-700 hover:bg-slate-600'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNextCard}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-cyan-500 px-3.5 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-cyan-400"
            >
              <span>Siguiente</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>

        {/* 2. Interactive Timeline */}
        <section
          aria-label="Línea de tiempo interactiva de la ciencia"
          className="flex flex-col justify-between rounded-3xl border border-slate-800 bg-slate-900/90 p-4 sm:p-5 lg:col-span-5"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-amber-400" aria-hidden="true" />
                <h3 className="text-base font-semibold text-white">Línea de Tiempo Científica</h3>
              </div>
              <span className="text-xs text-slate-400">6 hitos</span>
            </div>
            <p className="mt-1 text-xs text-slate-400">
              Recorre cómo la curiosidad evolucionó desde el Paleolítico hasta la era digital.
            </p>

            {/* Horizontal Touch Timeline Selector */}
            <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1">
              {TIMELINE_ERAS.map((era) => {
                const isActive = era.id === activeEra.id;
                return (
                  <button
                    key={era.id}
                    type="button"
                    onClick={() => handleSelectEra(era.id)}
                    className={`min-h-[44px] shrink-0 rounded-xl border px-3 py-2 text-left transition-colors whitespace-nowrap ${
                      isActive
                        ? 'border-amber-500/60 bg-amber-500/15 text-amber-300'
                        : 'border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                    }`}
                  >
                    <span className="block font-mono-tabular text-[11px] font-semibold">{era.period}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4 rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
            <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
              <span>{activeEra.category}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular text-amber-400">{activeEra.period}</span>
            </div>
            <h4 className="mt-1.5 text-lg font-bold text-white">{activeEra.title}</h4>
            <p className="mt-0.5 text-xs font-medium text-cyan-400">{activeEra.figure}</p>

            <div className="mt-3 space-y-2.5 text-xs leading-relaxed text-slate-300">
              <div>
                <span className="font-semibold text-slate-100">Aporte clave: </span>
                {activeEra.breakthrough}
              </div>
              <div className="border-t border-slate-800/80 pt-2.5">
                <span className="font-semibold text-emerald-400">Impacto en la humanidad: </span>
                {activeEra.impact}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* 3. Dynamic Comparator */}
      <section
        aria-label="Comparador dinámico"
        className="rounded-3xl border border-slate-800 bg-slate-900/90 p-4 sm:p-5"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <Scale className="h-5 w-5 text-emerald-400" aria-hidden="true" />
            <div>
              <h3 className="text-base font-semibold text-white">Comparador Dinámico</h3>
              <p className="text-xs text-slate-400">Alterna entre criterios de investigación y evolución social</p>
            </div>
          </div>

          {/* Toggle Switch */}
          <div className="inline-flex rounded-xl bg-slate-950 p-1 border border-slate-800">
            <button
              type="button"
              onClick={() => {
                setComparatorMode('research');
                awardAction('compare_research', 15, 'Comparador de Investigación explorado');
              }}
              className={`min-h-[40px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                comparatorMode === 'research'
                  ? 'bg-cyan-500 text-slate-950'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Investigación Vulgar vs. Científica
            </button>
            <button
              type="button"
              onClick={() => {
                setComparatorMode('society');
                awardAction('compare_society', 15, 'Comparador Sociedad Antigua vs. Moderna');
              }}
              className={`min-h-[40px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                comparatorMode === 'society'
                  ? 'bg-emerald-500 text-slate-950'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Sociedad Antigua vs. Moderna
            </button>
          </div>
        </div>

        {/* Mobile Perspective Toggle (visible < md) */}
        <div className="mt-4 grid grid-cols-2 gap-2 md:hidden">
          <button
            type="button"
            onClick={() => setMobilePerspective('left')}
            className={`min-h-[44px] rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
              mobilePerspective === 'left'
                ? 'border-amber-500/60 bg-amber-500/15 text-amber-300'
                : 'border-slate-800 bg-slate-950/60 text-slate-400'
            }`}
          >
            {comparisonRows[0].leftTitle}
          </button>
          <button
            type="button"
            onClick={() => setMobilePerspective('right')}
            className={`min-h-[44px] rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
              mobilePerspective === 'right'
                ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-300'
                : 'border-slate-800 bg-slate-950/60 text-slate-400'
            }`}
          >
            {comparisonRows[0].rightTitle}
          </button>
        </div>

        {/* Comparison Criteria Cards */}
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          {comparisonRows.map((row) => (
            <div
              key={row.criterion}
              className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4"
            >
              <div className="flex items-center gap-2">
                <FlaskConical className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                <h4 className="text-sm font-semibold text-white">{row.criterion}</h4>
              </div>

              {/* Mobile view shows active side, Desktop shows both cleanly */}
              <div className="mt-3 space-y-3 md:grid md:grid-cols-2 md:gap-3 md:space-y-0">
                <div
                  className={`rounded-xl border border-slate-800/80 bg-slate-900/70 p-3 ${
                    mobilePerspective === 'left' ? 'block' : 'hidden md:block'
                  }`}
                >
                  <p className="text-[11px] font-semibold text-amber-400">{row.leftTitle}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">{row.leftText}</p>
                </div>

                <div
                  className={`rounded-xl border border-emerald-500/25 bg-emerald-950/20 p-3 ${
                    mobilePerspective === 'right' ? 'block' : 'hidden md:block'
                  }`}
                >
                  <p className="text-[11px] font-semibold text-emerald-400">{row.rightTitle}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-200">{row.rightText}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

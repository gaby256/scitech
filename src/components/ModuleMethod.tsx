import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
  Database,
  FileText,
  FlaskConical,
  Microscope,
  ShieldCheck,
  Target,
} from 'lucide-react';
import { ETHICS_CRITERIA, RESEARCH_CASES } from '../data/scitechData';
import { BadgeId } from '../types/scitech';

interface ModuleMethodProps {
  awardAction: (actionId: string, xpAmount: number, label: string) => void;
  unlockBadge: (badgeId: BadgeId) => void;
}

const STAGES = [
  '1. Observación',
  '2. Objetivos',
  '3. Hipótesis',
  '4. Enfoque',
  '5. Datos',
  '6. Conclusión',
];

export const ModuleMethod: React.FC<ModuleMethodProps> = ({ awardAction, unlockBadge }) => {
  const [selectedCaseId, setSelectedCaseId] = useState(RESEARCH_CASES[0].id);
  const [currentStage, setCurrentStage] = useState(0);
  const [observationText, setObservationText] = useState(RESEARCH_CASES[0].sampleObservation);
  const [selectedObjectiveIdx, setSelectedObjectiveIdx] = useState<number | null>(null);
  const [selectedHypothesisIdx, setSelectedHypothesisIdx] = useState<number | null>(null);
  const [selectedApproach, setSelectedApproach] = useState<'Cualitativa' | 'Cuantitativa' | 'Mixta' | null>(null);
  const [selectedEnvironment, setSelectedEnvironment] = useState<'Campo' | 'Laboratorio'>('Campo');
  const [selectedInstrument, setSelectedInstrument] = useState<string>('Encuesta y registro digital');
  const [customConclusion, setCustomConclusion] = useState(RESEARCH_CASES[0].conclusionPrompt);
  const [projectCompleted, setProjectCompleted] = useState(false);

  const [ethicsChecked, setEthicsChecked] = useState<Record<string, boolean>>({
    planificada: true,
    objetiva: true,
    original: false,
    sistematica: false,
    verificable: false,
    etica: false,
  });

  const activeCase = RESEARCH_CASES.find((c) => c.id === selectedCaseId) ?? RESEARCH_CASES[0];

  const handleSelectCase = (caseId: string) => {
    const nextCase = RESEARCH_CASES.find((c) => c.id === caseId) ?? RESEARCH_CASES[0];
    setSelectedCaseId(caseId);
    setCurrentStage(0);
    setObservationText(nextCase.sampleObservation);
    setSelectedObjectiveIdx(null);
    setSelectedHypothesisIdx(null);
    setSelectedApproach(null);
    setSelectedEnvironment(nextCase.environmentRecommendation);
    setCustomConclusion(nextCase.conclusionPrompt);
    setProjectCompleted(false);
  };

  const checkedCount = ETHICS_CRITERIA.filter((c) => ethicsChecked[c.id]).length;
  const rigorPercent = Math.round((checkedCount / ETHICS_CRITERIA.length) * 100);

  const checkUnlockRigorBadge = (completed: boolean, count: number) => {
    if (completed && count === ETHICS_CRITERIA.length) {
      unlockBadge('rigor');
    }
  };

  const handleToggleEthics = (id: string) => {
    setEthicsChecked((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      const count = ETHICS_CRITERIA.filter((c) => next[c.id]).length;
      if (count === ETHICS_CRITERIA.length) {
        awardAction('ethics_checklist_full', 40, 'Checklist de Ética y Rigor al 100%');
        checkUnlockRigorBadge(projectCompleted, count);
      }
      return next;
    });
  };

  const handleCompleteProject = () => {
    setProjectCompleted(true);
    awardAction(`method_project_${activeCase.id}`, 60, `Proyecto validado: ${activeCase.title}`);
    checkUnlockRigorBadge(true, checkedCount);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-emerald-400">Módulo 2 · Simulador Práctico</p>
          <h2 className="text-2xl font-bold tracking-tight text-white [text-wrap:balance]">
            Método Científico y Tipos de Investigación
          </h2>
        </div>
        <p className="font-mono-tabular text-xs text-slate-400">
          Etapa activa: <span className="font-semibold text-cyan-400">{currentStage + 1} / 6</span>
        </p>
      </div>

      {/* Problem Selector */}
      <section aria-label="Selector de problema real" className="rounded-3xl border border-slate-800 bg-slate-900/90 p-4 sm:p-5">
        <div className="flex items-center gap-2">
          <Target className="h-5 w-5 text-amber-400" aria-hidden="true" />
          <h3 className="text-base font-semibold text-white">1. Elige un problema real para investigar</h3>
        </div>
        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {RESEARCH_CASES.map((item) => {
            const isSelected = item.id === activeCase.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectCase(item.id)}
                className={`min-h-[56px] rounded-2xl border p-3.5 text-left transition-colors ${
                  isSelected
                    ? 'border-cyan-500/60 bg-cyan-500/10 text-white'
                    : 'border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-700'
                }`}
              >
                <p className="text-xs font-semibold">{item.title}</p>
                <p className="mt-1 line-clamp-2 text-[11px] text-slate-400">{item.context}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Split: 6-Stage Project Builder + Ethics & Rigor Checklist */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Step-by-Step Assistant */}
        <section
          aria-label="Constructor de proyecto científico"
          className="rounded-3xl border border-slate-800 bg-slate-900/90 p-4 sm:p-5 lg:col-span-7"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Microscope className="h-5 w-5 text-cyan-400" aria-hidden="true" />
              <h3 className="text-base font-semibold text-white">Constructor de Proyectos</h3>
            </div>
            <span className="font-mono-tabular text-xs text-slate-400">
              {Math.round(((currentStage + 1) / STAGES.length) * 100)}% recorrido
            </span>
          </div>

          {/* Horizontal Stage Pills (Interactive Navigation Buttons) */}
          <div className="no-scrollbar mt-4 flex gap-1.5 overflow-x-auto pb-1">
            {STAGES.map((stageLabel, idx) => {
              const isCurrent = idx === currentStage;
              const isVisited = idx < currentStage || projectCompleted;
              return (
                <button
                  key={stageLabel}
                  type="button"
                  onClick={() => setCurrentStage(idx)}
                  className={`min-h-[40px] shrink-0 rounded-xl px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    isCurrent
                      ? 'bg-cyan-500 font-semibold text-slate-950'
                      : isVisited
                        ? 'border border-emerald-500/40 bg-emerald-950/30 text-emerald-300'
                        : 'border border-slate-800 bg-slate-950/60 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {stageLabel}
                </button>
              );
            })}
          </div>

          {/* Active Stage Workspace */}
          <div className="mt-4 rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
            {currentStage === 0 && (
              <div className="space-y-3">
                <p className="text-xs font-medium text-cyan-400">Etapa 1 · Observación y Definición del Problema</p>
                <p className="text-sm text-slate-300">{activeCase.context}</p>
                <label htmlFor="observation-input" className="block text-xs font-semibold text-slate-200">
                  {activeCase.observationPrompt}
                </label>
                <textarea
                  id="observation-input"
                  rows={3}
                  value={observationText}
                  onChange={(e) => setObservationText(e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                />
                <p className="text-xs text-slate-400">
                  Una observación clara delimita hechos reales sin suposiciones apresuradas.
                </p>
              </div>
            )}

            {currentStage === 1 && (
              <div className="space-y-3">
                <p className="text-xs font-medium text-cyan-400">Etapa 2 · Formulación de Objetivos</p>
                <p className="text-sm text-slate-200">
                  Selecciona el objetivo que responde directamente al problema con una meta medible:
                </p>
                <div className="space-y-2">
                  {activeCase.objectiveOptions.map((opt, idx) => {
                    const isSelected = selectedObjectiveIdx === idx;
                    const isBest = idx === 0;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setSelectedObjectiveIdx(idx)}
                        className={`flex min-h-[48px] w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs transition-colors ${
                          isSelected
                            ? isBest
                              ? 'border-emerald-500/70 bg-emerald-950/40 text-emerald-200'
                              : 'border-amber-500/70 bg-amber-950/40 text-amber-200'
                            : 'border-slate-800 bg-slate-900/80 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        <span>{opt}</span>
                        {isSelected && isBest && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />}
                        {isSelected && !isBest && <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400" />}
                      </button>
                    );
                  })}
                </div>
                {selectedObjectiveIdx !== null && (
                  <p className={`text-xs ${selectedObjectiveIdx === 0 ? 'text-emerald-300' : 'text-amber-300'}`}>
                    {selectedObjectiveIdx === 0
                      ? 'Correcto: plantea qué investigar, qué variable mejorar y una meta concreta.'
                      : 'Cuidado: un objetivo científico debe ser claro, medible y orientado a resolver la causa raíz.'}
                  </p>
                )}
              </div>
            )}

            {currentStage === 2 && (
              <div className="space-y-3">
                <p className="text-xs font-medium text-cyan-400">Etapa 3 · Planteamiento de Hipótesis</p>
                <p className="text-sm text-slate-200">
                  Elige una hipótesis comprobable que relacione una acción tecnológica con un resultado medible:
                </p>
                <div className="space-y-2">
                  {activeCase.hypothesisOptions.map((opt, idx) => {
                    const isSelected = selectedHypothesisIdx === idx;
                    const isBest = idx === 0;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setSelectedHypothesisIdx(idx)}
                        className={`flex min-h-[48px] w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs transition-colors ${
                          isSelected
                            ? isBest
                              ? 'border-emerald-500/70 bg-emerald-950/40 text-emerald-200'
                              : 'border-amber-500/70 bg-amber-950/40 text-amber-200'
                            : 'border-slate-800 bg-slate-900/80 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        <span>{opt}</span>
                        {isSelected && isBest && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />}
                        {isSelected && !isBest && <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400" />}
                      </button>
                    );
                  })}
                </div>
                {selectedHypothesisIdx !== null && (
                  <p className={`text-xs ${selectedHypothesisIdx === 0 ? 'text-emerald-300' : 'text-amber-300'}`}>
                    {selectedHypothesisIdx === 0
                      ? 'Excelente hipótesis: es falsable y puede comprobarse con datos reales.'
                      : 'Esta afirmación no es verificable ni explica la causa del fenómeno observado.'}
                  </p>
                )}
              </div>
            )}

            {currentStage === 3 && (
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-medium text-cyan-400">Etapa 4 · Tipo de Investigación y Entorno</p>
                  <p className="mt-1 text-sm text-slate-200">Selecciona el enfoque metodológico más adecuado:</p>
                  <div className="mt-2.5 grid grid-cols-3 gap-2">
                    {(['Cualitativa', 'Cuantitativa', 'Mixta'] as const).map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setSelectedApproach(type)}
                        className={`min-h-[44px] rounded-xl border px-2.5 py-2 text-xs font-semibold transition-colors ${
                          selectedApproach === type
                            ? 'border-cyan-500 bg-cyan-500/15 text-cyan-300'
                            : 'border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                  {selectedApproach && (
                    <div className="mt-3 rounded-xl border border-slate-800 bg-slate-900/80 p-3 text-xs leading-relaxed text-slate-300">
                      <span
                        className={`font-semibold ${
                          selectedApproach === activeCase.recommendedApproach ? 'text-emerald-400' : 'text-amber-400'
                        }`}
                      >
                        {selectedApproach === activeCase.recommendedApproach
                          ? `Enfoque óptimo (${activeCase.recommendedApproach}): `
                          : `Sugerencia del laboratorio (${activeCase.recommendedApproach}): `}
                      </span>
                      {activeCase.approachReason}
                    </div>
                  )}
                </div>

                <div>
                  <p className="text-xs font-semibold text-slate-200">Entorno de validación</p>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {(['Campo', 'Laboratorio'] as const).map((env) => (
                      <button
                        key={env}
                        type="button"
                        onClick={() => setSelectedEnvironment(env)}
                        className={`min-h-[44px] rounded-xl border px-3 py-2 text-xs font-medium transition-colors ${
                          selectedEnvironment === env
                            ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-300'
                            : 'border-slate-800 bg-slate-900 text-slate-400'
                        }`}
                      >
                        {env === 'Campo' ? 'Trabajo de Campo (entorno real)' : 'Laboratorio (variables aisladas)'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {currentStage === 4 && (
              <div className="space-y-3">
                <p className="text-xs font-medium text-cyan-400">Etapa 5 · Recolección y Análisis de Datos</p>
                <p className="text-sm text-slate-200">Elige el instrumento confiable para recolectar evidencia:</p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {['Encuesta y registro digital', 'Sensor IoT / Medición física', 'Entrevista estructurada'].map(
                    (inst) => (
                      <button
                        key={inst}
                        type="button"
                        onClick={() => setSelectedInstrument(inst)}
                        className={`min-h-[44px] rounded-xl border px-3 py-2 text-xs font-medium transition-colors ${
                          selectedInstrument === inst
                            ? 'border-cyan-500 bg-cyan-500/15 text-cyan-300'
                            : 'border-slate-800 bg-slate-900 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {inst}
                      </button>
                    )
                  )}
                </div>

                <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-3.5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
                    <Database className="h-4 w-4" aria-hidden="true" />
                    <span>Hallazgo registrado ({selectedInstrument})</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-200">{activeCase.dataInsight}</p>
                </div>
              </div>
            )}

            {currentStage === 5 && (
              <div className="space-y-3">
                <p className="text-xs font-medium text-emerald-400">Etapa 6 · Conclusiones y Síntesis</p>
                <label htmlFor="conclusion-input" className="block text-xs font-semibold text-slate-200">
                  Redacta o ajusta tu conclusión basada en evidencia:
                </label>
                <textarea
                  id="conclusion-input"
                  rows={3}
                  value={customConclusion}
                  onChange={(e) => setCustomConclusion(e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-sm text-white focus:border-emerald-400 focus:outline-none"
                />

                <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-3 text-xs text-slate-300">
                  <p className="font-semibold text-white">Ficha del Proyecto Científico</p>
                  <p className="mt-1">
                    Problema: <span className="text-slate-200">{activeCase.title}</span>
                  </p>
                  <p className="mt-0.5">
                    Enfoque: <span className="text-cyan-400">{selectedApproach ?? activeCase.recommendedApproach}</span> ·
                    Entorno: <span className="text-emerald-400">{selectedEnvironment}</span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleCompleteProject}
                  className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>{projectCompleted ? 'Proyecto Validado (+60 XP)' : 'Validar Proyecto Científico (+60 XP)'}</span>
                </button>
              </div>
            )}
          </div>

          {/* Stage Controls */}
          <div className="mt-4 flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={currentStage === 0}
              onClick={() => setCurrentStage((prev) => Math.max(0, prev - 1))}
              className="min-h-[44px] rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-800 disabled:opacity-40"
            >
              Etapa anterior
            </button>

            {currentStage < STAGES.length - 1 ? (
              <button
                type="button"
                onClick={() => setCurrentStage((prev) => Math.min(STAGES.length - 1, prev + 1))}
                className="min-h-[44px] rounded-xl bg-cyan-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-cyan-400"
              >
                Siguiente etapa
              </button>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400">
                <FlaskConical className="h-4 w-4" aria-hidden="true" />
                <span>Fase final lista</span>
              </span>
            )}
          </div>
        </section>

        {/* Ethics & Rigor Checklist */}
        <section
          aria-label="Checklist de ética y rigor científico"
          className="rounded-3xl border border-slate-800 bg-slate-900/90 p-4 sm:p-5 lg:col-span-5"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2">
              <ClipboardCheck className="h-5 w-5 text-emerald-400" aria-hidden="true" />
              <div>
                <h3 className="text-base font-semibold text-white">Checklist de Ética y Rigor</h3>
                <p className="text-xs text-slate-400">Evalúa la calidad de tu investigación</p>
              </div>
            </div>
            <span className="font-mono-tabular text-sm font-bold text-emerald-400">{rigorPercent}%</span>
          </div>

          {/* Progress Bar */}
          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-amber-400 via-cyan-400 to-emerald-400 transition-all duration-300"
              style={{ width: `${rigorPercent}%` }}
            />
          </div>

          <div className="mt-4 space-y-2.5">
            {ETHICS_CRITERIA.map((criterion) => {
              const checked = !!ethicsChecked[criterion.id];
              return (
                <button
                  key={criterion.id}
                  type="button"
                  role="checkbox"
                  aria-checked={checked}
                  onClick={() => handleToggleEthics(criterion.id)}
                  className={`flex min-h-[56px] w-full items-start gap-3 rounded-2xl border p-3 text-left transition-colors ${
                    checked
                      ? 'border-emerald-500/40 bg-emerald-950/20'
                      : 'border-slate-800 bg-slate-950/60 hover:border-slate-700'
                  }`}
                >
                  <div
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                      checked
                        ? 'border-emerald-400 bg-emerald-500 text-slate-950'
                        : 'border-slate-600 bg-slate-900 text-transparent'
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-white">{criterion.label}</span>
                      <span className={`text-[11px] font-medium ${checked ? 'text-emerald-400' : 'text-amber-400'}`}>
                        {checked ? 'Verificado' : 'Pendiente'}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-300">{criterion.question}</p>
                    {!checked && (
                      <p className="mt-1 text-[11px] text-amber-300/90">Riesgo: {criterion.riskIfMissing}</p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-slate-800 bg-slate-950/70 p-3.5">
            <ShieldCheck
              className={`mt-0.5 h-5 w-5 shrink-0 ${
                rigorPercent === 100 && projectCompleted ? 'text-emerald-400' : 'text-cyan-400'
              }`}
              aria-hidden="true"
            />
            <p className="text-xs leading-relaxed text-slate-300">
              {rigorPercent === 100 && projectCompleted
                ? '¡Rigor completo! Tu investigación evita sesgos personales, respeta la privacidad y genera resultados confiables.'
                : 'Completa las 6 etapas del proyecto y verifica los 6 criterios éticos para obtener la insignia Rigor Científico.'}
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

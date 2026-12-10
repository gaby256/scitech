import React, { useState } from 'react';
import {
  AlertOctagon,
  Award,
  BarChart3,
  Briefcase,
  CheckCircle2,
  Clock,
  Layers,
  MessageSquare,
  RotateCcw,
  ShieldAlert,
  Smile,
} from 'lucide-react';
import { BUSINESS_SCENES } from '../data/scitechData';
import { BadgeId, BusinessOption } from '../types/scitech';

interface ModuleBusinessProps {
  awardAction: (actionId: string, xpAmount: number, label: string) => void;
  unlockBadge: (badgeId: BadgeId) => void;
}

const INITIAL_KPIS = {
  organization: 22,
  timeSaved: 15,
  satisfaction: 28,
  risk: 10,
};

export const ModuleBusiness: React.FC<ModuleBusinessProps> = ({ awardAction, unlockBadge }) => {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [decisions, setDecisions] = useState<Record<string, BusinessOption>>({});

  const kpis = Object.values(decisions).reduce(
    (acc, opt) => ({
      organization: Math.max(0, Math.min(100, acc.organization + opt.kpiDelta.organization)),
      timeSaved: Math.max(0, Math.min(100, acc.timeSaved + opt.kpiDelta.timeSaved)),
      satisfaction: Math.max(0, Math.min(100, acc.satisfaction + opt.kpiDelta.satisfaction)),
      risk: Math.max(0, Math.min(100, acc.risk + opt.kpiDelta.risk)),
    }),
    INITIAL_KPIS
  );

  const allCompleted = Object.keys(decisions).length === BUSINESS_SCENES.length;
  const activeScene = BUSINESS_SCENES[sceneIndex];
  const selectedOption = decisions[activeScene.id];

  const handleChooseOption = (option: BusinessOption) => {
    const nextDecisions = { ...decisions, [activeScene.id]: option };
    setDecisions(nextDecisions);
    awardAction(`business_${activeScene.id}`, 25, `Decisión tomada en ${activeScene.sceneNumber}`);

    if (Object.keys(nextDecisions).length === BUSINESS_SCENES.length) {
      const finalKpis = Object.values(nextDecisions).reduce(
        (acc, opt) => ({
          organization: Math.max(0, Math.min(100, acc.organization + opt.kpiDelta.organization)),
          timeSaved: Math.max(0, Math.min(100, acc.timeSaved + opt.kpiDelta.timeSaved)),
          satisfaction: Math.max(0, Math.min(100, acc.satisfaction + opt.kpiDelta.satisfaction)),
          risk: Math.max(0, Math.min(100, acc.risk + opt.kpiDelta.risk)),
        }),
        INITIAL_KPIS
      );

      if (finalKpis.organization >= 75 && finalKpis.risk <= 35) {
        awardAction('business_master_complete', 80, 'Gestión Empresarial Digital exitosa');
        unlockBadge('estratega');
      }
    }
  };

  const handleRestart = () => {
    setDecisions({});
    setSceneIndex(0);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-amber-400">Módulo 4 · Caso Práctico Gamificado</p>
          <h2 className="text-2xl font-bold tracking-tight text-white [text-wrap:balance]">
            Reto Gestión Empresarial y Tecnología
          </h2>
        </div>
        <button
          type="button"
          onClick={handleRestart}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reiniciar caso</span>
        </button>
      </div>

      {/* Live KPI Dashboard Strip (4 Columns on Desktop, 2x2 on Mobile) */}
      <section aria-label="Indicadores de desempeño de la empresa" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-3.5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <Layers className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
              <span>Organización</span>
            </span>
            <span className="font-mono-tabular font-bold text-cyan-400">{kpis.organization}%</span>
          </div>
          <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-cyan-400 transition-all duration-300"
              style={{ width: `${kpis.organization}%` }}
            />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-3.5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              <span>Tiempo Ahorrado</span>
            </span>
            <span className="font-mono-tabular font-bold text-emerald-400">{kpis.timeSaved}%</span>
          </div>
          <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-emerald-400 transition-all duration-300"
              style={{ width: `${kpis.timeSaved}%` }}
            />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-3.5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <Smile className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
              <span>Satisfacción</span>
            </span>
            <span className="font-mono-tabular font-bold text-sky-400">{kpis.satisfaction}%</span>
          </div>
          <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-sky-400 transition-all duration-300"
              style={{ width: `${kpis.satisfaction}%` }}
            />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-3.5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <ShieldAlert className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
              <span>Riesgo y Privacidad</span>
            </span>
            <span
              className={`font-mono-tabular font-bold ${
                kpis.risk > 35 ? 'text-rose-400' : 'text-amber-400'
              }`}
            >
              {kpis.risk}%
            </span>
          </div>
          <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                kpis.risk > 35 ? 'bg-rose-500' : 'bg-amber-400'
              }`}
              style={{ width: `${kpis.risk}%` }}
            />
          </div>
        </div>
      </section>

      {/* Roleplay Arena */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Scene Selector & Story Dialogue */}
        <section
          aria-label="Escenario de decisión empresarial"
          className="rounded-3xl border border-slate-800 bg-slate-900/90 p-4 sm:p-5 lg:col-span-7"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-cyan-400" aria-hidden="true" />
              <h3 className="text-base font-semibold text-white">Rol: Laura, Gestora Empresarial</h3>
            </div>
            <span className="font-mono-tabular text-xs text-slate-400">
              {Object.keys(decisions).length}/{BUSINESS_SCENES.length} decisiones
            </span>
          </div>

          {/* Scene Tabs */}
          <div className="mt-4 grid grid-cols-4 gap-1.5">
            {BUSINESS_SCENES.map((scene, idx) => {
              const isCurrent = idx === sceneIndex;
              const isDone = !!decisions[scene.id];
              return (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => setSceneIndex(idx)}
                  className={`min-h-[44px] rounded-xl border px-2 py-2 text-xs font-semibold transition-colors ${
                    isCurrent
                      ? 'border-cyan-500 bg-cyan-500/15 text-cyan-300'
                      : isDone
                        ? 'border-emerald-500/40 bg-emerald-950/25 text-emerald-300'
                        : 'border-slate-800 bg-slate-950/60 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Escena {idx + 1}
                </button>
              );
            })}
          </div>

          {/* Story Panel */}
          <div className="mt-4 rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
            <p className="text-xs font-medium text-amber-400">{activeScene.sceneNumber}</p>
            <h4 className="mt-1 text-lg font-bold text-white">{activeScene.title}</h4>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">{activeScene.narrator}</p>

            <div className="mt-3 rounded-xl border border-slate-800 bg-slate-900/90 p-3">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-cyan-400">
                <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{activeScene.dialogueSpeaker}</span>
              </div>
              <p className="mt-1 text-sm italic text-slate-200">“{activeScene.dialogueText}”</p>
            </div>
          </div>

          {/* Decision Options */}
          <div className="mt-4 space-y-2.5">
            <p className="text-xs font-semibold text-slate-200">
              Elige la herramienta o estrategia tecnológica a implementar:
            </p>
            {activeScene.options.map((opt) => {
              const isSelected = selectedOption?.id === opt.id;
              const isRisky = opt.techType === 'Riesgo';
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleChooseOption(opt)}
                  className={`flex min-h-[56px] w-full flex-col gap-1 rounded-2xl border p-3.5 text-left transition-colors ${
                    isSelected
                      ? isRisky
                        ? 'border-rose-500/60 bg-rose-950/30'
                        : 'border-emerald-500/60 bg-emerald-950/30'
                      : 'border-slate-800 bg-slate-950/60 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-white">{opt.label}</span>
                    <span
                      className={`shrink-0 text-[11px] font-medium ${
                        opt.techType === 'Riesgo'
                          ? 'text-rose-400'
                          : opt.techType === 'Dura'
                            ? 'text-cyan-400'
                            : opt.techType === 'Blanda'
                              ? 'text-emerald-400'
                              : 'text-amber-400'
                      }`}
                    >
                      Tecnología {opt.techType}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">{opt.description}</p>
                </button>
              );
            })}
          </div>

          {/* Scene Navigation */}
          <div className="mt-4 flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={sceneIndex === 0}
              onClick={() => setSceneIndex((prev) => Math.max(0, prev - 1))}
              className="min-h-[44px] rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-2 text-xs font-medium text-slate-200 hover:bg-slate-800 disabled:opacity-40"
            >
              Escena anterior
            </button>
            {sceneIndex < BUSINESS_SCENES.length - 1 && (
              <button
                type="button"
                onClick={() => setSceneIndex((prev) => Math.min(BUSINESS_SCENES.length - 1, prev + 1))}
                className="min-h-[44px] rounded-xl bg-cyan-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-cyan-400"
              >
                Siguiente escena
              </button>
            )}
          </div>
        </section>

        {/* Feedback & Executive Summary Column */}
        <section
          aria-label="Retroalimentación y resultado empresarial"
          className="space-y-4 lg:col-span-5"
        >
          {/* Live Feedback Card */}
          <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-4 sm:p-5">
            <div className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-emerald-400" aria-hidden="true" />
              <h3 className="text-base font-semibold text-white">Impacto en Tiempo Real</h3>
            </div>

            {selectedOption ? (
              <div className="mt-4 space-y-3">
                <div
                  className={`rounded-2xl border p-3.5 ${
                    selectedOption.techType === 'Riesgo'
                      ? 'border-rose-500/40 bg-rose-950/25'
                      : 'border-emerald-500/40 bg-emerald-950/25'
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs font-semibold">
                    {selectedOption.techType === 'Riesgo' ? (
                      <>
                        <AlertOctagon className="h-4 w-4 text-rose-400" aria-hidden="true" />
                        <span className="text-rose-300">Alerta de Riesgo Tecnológico</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                        <span className="text-emerald-300">Implementación Acertada</span>
                      </>
                    )}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-200">{selectedOption.feedback}</p>
                </div>

                <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-3.5">
                  <p className="text-xs font-semibold text-cyan-400">{selectedOption.speaker}</p>
                  <p className="mt-1 text-xs italic leading-relaxed text-slate-300">
                    “{selectedOption.dialogueResponse}”
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2 font-mono-tabular text-xs">
                  <div className="rounded-xl border border-slate-800 bg-slate-950/50 px-3 py-2">
                    <span className="text-slate-400">Organización: </span>
                    <span className="font-semibold text-cyan-400">
                      {selectedOption.kpiDelta.organization >= 0 ? '+' : ''}
                      {selectedOption.kpiDelta.organization}%
                    </span>
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-slate-950/50 px-3 py-2">
                    <span className="text-slate-400">Tiempo: </span>
                    <span className="font-semibold text-emerald-400">
                      {selectedOption.kpiDelta.timeSaved >= 0 ? '+' : ''}
                      {selectedOption.kpiDelta.timeSaved}%
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <p className="mt-4 rounded-2xl border border-dashed border-slate-800 bg-slate-950/40 p-4 text-xs leading-relaxed text-slate-400">
                Selecciona una opción tecnológica en la escena actual para observar cómo cambia la organización,
                el ahorro de tiempo, la satisfacción del cliente y el nivel de riesgo.
              </p>
            )}
          </div>

          {/* Executive Moral & Badge Status */}
          <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-4 sm:p-5">
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5 text-amber-400" aria-hidden="true" />
              <h3 className="text-base font-semibold text-white">Moraleja del Gestor Empresarial</h3>
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-slate-300">
              La tecnología no reemplaza las capacidades del Gestor Empresarial: fortalece su liderazgo, optimiza
              los recursos mediante evidencias verificables y mejora la calidad de atención al cliente.
            </p>

            {allCompleted && (
              <div
                className={`mt-4 rounded-2xl border p-3.5 text-xs ${
                  kpis.organization >= 75 && kpis.risk <= 35
                    ? 'border-emerald-500/50 bg-emerald-950/30 text-emerald-200'
                    : 'border-amber-500/50 bg-amber-950/30 text-amber-200'
                }`}
              >
                <p className="font-semibold">
                  {kpis.organization >= 75 && kpis.risk <= 35
                    ? '¡Reto superado! Insignia Estratega Digital desbloqueada.'
                    : 'Caso completado con riesgos elevados. Prueba otras decisiones para bajar el riesgo ≤ 35% y subir organización ≥ 75%.'}
                </p>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

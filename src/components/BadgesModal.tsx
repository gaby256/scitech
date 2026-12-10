import React from 'react';
import { Award, CheckCircle2, Lock, RotateCcw, Sparkles, X } from 'lucide-react';
import { LAB_BADGES } from '../data/scitechData';
import { BadgeId } from '../types/scitech';

interface BadgesModalProps {
  isOpen: boolean;
  onClose: () => void;
  xp: number;
  level: number;
  levelProgress: number;
  unlockedBadges: BadgeId[];
  onReset: () => void;
}

export const BadgesModal: React.FC<BadgesModalProps> = ({
  isOpen,
  onClose,
  xp,
  level,
  levelProgress,
  unlockedBadges,
  onReset,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/75 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="badges-modal-title"
    >
      <div className="max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-slate-700/80 bg-slate-900 p-5 shadow-2xl sm:rounded-3xl sm:p-6">
        <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-slate-700 sm:hidden" aria-hidden="true" />
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-cyan-400">Progreso Científico</p>
            <h2 id="badges-modal-title" className="text-xl font-bold text-white">
              Bitácora de Insignias y XP
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
            aria-label="Cerrar bitácora de insignias"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
          <div className="flex items-baseline justify-between">
            <div>
              <span className="text-xs text-slate-400">Nivel de Investigador</span>
              <p className="font-display text-2xl font-bold text-white">
                Nivel <span className="font-mono-tabular text-emerald-400">{level}</span>
              </p>
            </div>
            <div className="text-right">
              <span className="text-xs text-slate-400">XP Científico</span>
              <p className="font-mono-tabular text-2xl font-bold text-amber-400">{xp} XP</p>
            </div>
          </div>
          <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-cyan-400 transition-all duration-300"
              style={{ width: `${Math.max(8, levelProgress)}%` }}
            />
          </div>
          <p className="mt-2 text-xs text-slate-400">
            Insignias desbloqueadas:{' '}
            <span className="font-mono-tabular font-semibold text-slate-200">
              {unlockedBadges.length} / {LAB_BADGES.length}
            </span>
          </p>
        </div>

        <div className="mt-5 space-y-3">
          {LAB_BADGES.map((badge) => {
            const isUnlocked = unlockedBadges.includes(badge.id);
            return (
              <div
                key={badge.id}
                className={`flex items-start gap-3.5 rounded-2xl border p-3.5 transition-colors ${
                  isUnlocked
                    ? 'border-emerald-500/40 bg-emerald-950/25'
                    : 'border-slate-800 bg-slate-900/60'
                }`}
              >
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                    isUnlocked ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-800 text-slate-500'
                  }`}
                >
                  {isUnlocked ? (
                    <Award className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <Lock className="h-4 w-4" aria-hidden="true" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-white">{badge.title}</h3>
                    <span className="font-mono-tabular text-xs font-medium text-amber-400">
                      +{badge.xpBonus} XP
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-400">{badge.module}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">{badge.subtitle}</p>
                  <div className="mt-1.5 flex items-center gap-1 text-xs font-medium">
                    {isUnlocked ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                        <span className="text-emerald-400">Completado</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                        <span className="text-slate-500">Pendiente en laboratorio</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-800 pt-4">
          <button
            type="button"
            onClick={() => {
              onReset();
              onClose();
            }}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium text-slate-400 transition-colors hover:bg-slate-800 hover:text-slate-200"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reiniciar progreso</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] rounded-xl bg-slate-100 px-5 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-white"
          >
            Continuar
          </button>
        </div>
      </div>
    </div>
  );
};

import { useCallback, useEffect, useState } from 'react';
import { LAB_BADGES } from '../data/scitechData';
import { BadgeId, GamificationState } from '../types/scitech';

const STORAGE_KEY = 'scitech_lab_progress_v1';

const INITIAL_STATE: GamificationState = {
  xp: 0,
  unlockedBadges: [],
  completedActions: [],
};

export interface ToastNotice {
  id: number;
  title: string;
  xpGain: number;
}

export function useGamification() {
  const [state, setState] = useState<GamificationState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as GamificationState;
        return {
          xp: typeof parsed.xp === 'number' ? parsed.xp : 0,
          unlockedBadges: Array.isArray(parsed.unlockedBadges) ? parsed.unlockedBadges : [],
          completedActions: Array.isArray(parsed.completedActions) ? parsed.completedActions : [],
        };
      }
    } catch {
      // Fallback to initial state if storage unavailable
    }
    return INITIAL_STATE;
  });

  const [toast, setToast] = useState<ToastNotice | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const awardAction = useCallback((actionId: string, xpAmount: number, label: string) => {
    setState((prev) => {
      if (prev.completedActions.includes(actionId)) {
        return prev;
      }
      setToast({
        id: Date.now(),
        title: label,
        xpGain: xpAmount,
      });
      return {
        ...prev,
        xp: prev.xp + xpAmount,
        completedActions: [...prev.completedActions, actionId],
      };
    });
  }, []);

  const unlockBadge = useCallback((badgeId: BadgeId) => {
    setState((prev) => {
      if (prev.unlockedBadges.includes(badgeId)) {
        return prev;
      }
      const badge = LAB_BADGES.find((b) => b.id === badgeId);
      const bonus = badge ? badge.xpBonus : 50;
      setToast({
        id: Date.now(),
        title: `Insignia desbloqueada: ${badge?.title ?? badgeId}`,
        xpGain: bonus,
      });
      return {
        ...prev,
        xp: prev.xp + bonus,
        unlockedBadges: [...prev.unlockedBadges, badgeId],
      };
    });
  }, []);

  const resetProgress = useCallback(() => {
    setState(INITIAL_STATE);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, []);

  const level = Math.floor(state.xp / 120) + 1;
  const levelProgress = Math.round(((state.xp % 120) / 120) * 100);

  return {
    xp: state.xp,
    level,
    levelProgress,
    unlockedBadges: state.unlockedBadges,
    completedActions: state.completedActions,
    toast,
    dismissToast: () => setToast(null),
    awardAction,
    unlockBadge,
    resetProgress,
  };
}

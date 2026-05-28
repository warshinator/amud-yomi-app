import { useState, useEffect, useCallback, useMemo } from "react";
import {
  loadPlans, savePlans, loadActivePlanId, saveActivePlanId,
  updatePlanCompletion, addPlan, deletePlan, generatePlanId,
} from "../utils/storage";
import {
  generateSchedule, getCurrentIndex, OFFICIAL_AMUD_YOMI_PLAN,
} from "../utils/scheduler";
import { msUntilMidnight } from "../utils/dateUtils";

export function usePlan() {
  // ─── Core state ───────────────────────────────────────────────────────────
  const [plans, setPlans] = useState(() => loadPlans());
  const [activePlanId, setActivePlanIdState] = useState(() =>
    loadActivePlanId(loadPlans())
  );

  // ─── Derived: active plan ─────────────────────────────────────────────────
  const activePlan = useMemo(
    () => plans.find(p => p.id === activePlanId) || plans[0],
    [plans, activePlanId]
  );

  // ─── Derived: schedule for active plan ───────────────────────────────────
  const schedule = useMemo(
    () => generateSchedule(activePlan),
    [activePlan]
  );

  // ─── Derived: completed map for active plan ───────────────────────────────
  const completed = activePlan?.completed || {};

  // ─── Derived: current index ───────────────────────────────────────────────
  const currentIndex = useMemo(
    () => getCurrentIndex(schedule, completed),
    [schedule, completed]
  );

  // ─── Persist plans whenever they change ──────────────────────────────────
  useEffect(() => {
    savePlans(plans);
  }, [plans]);

  // ─── Midnight auto-advance ────────────────────────────────────────────────
  useEffect(() => {
    let timeout;
    const schedule = () => {
      timeout = setTimeout(() => {
        // Force re-render at midnight so currentIndex recalculates
        setPlans(p => [...p]);
        schedule();
      }, msUntilMidnight());
    };
    schedule();
    return () => clearTimeout(timeout);
  }, []);

  // ─── Actions ──────────────────────────────────────────────────────────────

  const switchPlan = useCallback((planId) => {
    setActivePlanIdState(planId);
    saveActivePlanId(planId);
  }, []);

  const toggleComplete = useCallback((index) => {
    setPlans(prev => {
      const plan = prev.find(p => p.id === activePlanId);
      if (!plan) return prev;
      const next = { ...plan.completed };
      if (next[index]) delete next[index];
      else next[index] = true;
      return updatePlanCompletion(prev, activePlanId, next);
    });
  }, [activePlanId]);

  const createPlan = useCallback((config) => {
    const newPlan = {
      id: generatePlanId(),
      title: config.title || "My Plan",
      type: config.type || "full-shas",
      mesechtos: config.mesechtos || null,
      startDate: config.startDate || new Date().toISOString().slice(0, 10),
      pace: config.pace || 1,
      skipDays: config.skipDays || [],
      completed: {},
      createdAt: new Date().toISOString(),
      isOfficial: false,
    };
    setPlans(prev => addPlan(prev, newPlan));
    switchPlan(newPlan.id);
    return newPlan.id;
  }, [switchPlan]);

  const removePlan = useCallback((planId) => {
    setPlans(prev => {
      const updated = deletePlan(prev, planId);
      // If we deleted the active plan, switch to first available
      if (planId === activePlanId && updated.length > 0) {
        switchPlan(updated[0].id);
      }
      return updated;
    });
  }, [activePlanId, switchPlan]);

  return {
    // State
    plans,
    activePlan,
    activePlanId,
    schedule,
    completed,
    currentIndex,

    // Actions
    switchPlan,
    toggleComplete,
    createPlan,
    removePlan,
  };
}

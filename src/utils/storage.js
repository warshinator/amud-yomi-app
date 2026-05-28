import { OFFICIAL_AMUD_YOMI_PLAN } from "./scheduler";

const KEYS = {
  PLANS: "amudYomi_plans",
  ACTIVE_PLAN_ID: "amudYomi_activePlanId",
  // Legacy key — migrated on first load
  LEGACY_COMPLETED: "amudYomi_completed",
};

function safeGet(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function safeSet(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.warn("localStorage write failed:", e);
  }
}

/**
 * Load all plans from storage.
 * Migrates legacy completion data into the official plan on first run.
 */
export function loadPlans() {
  let plans = safeGet(KEYS.PLANS, null);

  if (!plans) {
    // First run — check for legacy completion data to migrate
    const legacyCompleted = safeGet(KEYS.LEGACY_COMPLETED, {});
    const officialPlan = {
      ...OFFICIAL_AMUD_YOMI_PLAN,
      completed: legacyCompleted,
    };
    plans = [officialPlan];
    safeSet(KEYS.PLANS, plans);
    // Clean up legacy key
    try { localStorage.removeItem(KEYS.LEGACY_COMPLETED); } catch {}
  }

  // Always ensure the official plan exists
  const hasOfficial = plans.some(p => p.id === OFFICIAL_AMUD_YOMI_PLAN.id);
  if (!hasOfficial) {
    plans = [{ ...OFFICIAL_AMUD_YOMI_PLAN }, ...plans];
    safeSet(KEYS.PLANS, plans);
  }

  return plans;
}

export function savePlans(plans) {
  safeSet(KEYS.PLANS, plans);
}

export function loadActivePlanId(plans) {
  const saved = safeGet(KEYS.ACTIVE_PLAN_ID, null);
  // Validate it still exists
  if (saved && plans.some(p => p.id === saved)) return saved;
  return plans[0]?.id || OFFICIAL_AMUD_YOMI_PLAN.id;
}

export function saveActivePlanId(id) {
  safeSet(KEYS.ACTIVE_PLAN_ID, id);
}

/**
 * Update completion for a specific plan in the plans array.
 */
export function updatePlanCompletion(plans, planId, completed) {
  return plans.map(p => p.id === planId ? { ...p, completed } : p);
}

/**
 * Add a new plan.
 */
export function addPlan(plans, plan) {
  return [...plans, plan];
}

/**
 * Delete a plan (cannot delete the official one).
 */
export function deletePlan(plans, planId) {
  if (planId === OFFICIAL_AMUD_YOMI_PLAN.id) return plans;
  return plans.filter(p => p.id !== planId);
}

/**
 * Generate a unique plan ID.
 */
export function generatePlanId() {
  return `plan_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

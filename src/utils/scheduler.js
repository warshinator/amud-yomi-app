import { MESECHTOS } from "../data/mesechtos";

/**
 * Plan config shape:
 * {
 *   id: string,
 *   title: string,
 *   type: "full-shas" | "single" | "custom",
 *   mesechtos: string[],       // for single/custom: which mesechtos to include
 *   startDate: string,         // ISO date string "2026-05-23"
 *   pace: number,              // amudim per day (default 1)
 *   skipDays: number[],        // day-of-week to skip (0=Sun ... 6=Sat), future use
 *   completed: { [index]: true },
 *   createdAt: string,
 * }
 *
 * Generated schedule entry shape:
 * {
 *   index: number,
 *   mesechta: string,
 *   hebrew: string,
 *   sefaria: string,
 *   daf: number,
 *   amud: "a" | "b",
 *   date: Date,               // scheduled date for this amud
 * }
 */

/**
 * Build a flat amudim list from a list of mesechta names.
 * If names is empty/null, uses all of Shas in order.
 */
export function buildAmudimList(masechtosFilter = null) {
  const source = masechtosFilter
    ? MESECHTOS.filter(m => masechtosFilter.includes(m.name))
    : MESECHTOS;

  const list = [];
  for (const m of source) {
    for (let daf = 2; daf <= m.dafim; daf++) {
      list.push({
        mesechta: m.name,
        hebrew: m.hebrew,
        sefaria: m.sefaria,
        daf,
        amud: "a",
      });
      list.push({
        mesechta: m.name,
        hebrew: m.hebrew,
        sefaria: m.sefaria,
        daf,
        amud: "b",
      });
    }
  }
  return list;
}

/**
 * Generate a full schedule from a plan config.
 * Returns array of schedule entries with dates attached.
 * pace > 1 means multiple amudim share the same date.
 */
export function generateSchedule(plan) {
  const amudim = buildAmudimList(
    plan.type === "full-shas" ? null : plan.mesechtos
  );

  const startDate = new Date(plan.startDate + "T00:00:00");
  const pace = plan.pace || 1;

  return amudim.map((entry, index) => {
    const daysOffset = Math.floor(index / pace);
    const date = new Date(startDate);
    date.setDate(date.getDate() + daysOffset);
    return { ...entry, index, date };
  });
}

/**
 * Given a plan and its completion data, return the current index.
 * Current = first unchecked entry.
 */
export function getCurrentIndex(schedule, completed) {
  for (let i = 0; i < schedule.length; i++) {
    if (!completed[i]) return i;
  }
  return schedule.length - 1;
}

/**
 * Get total amudim count for a plan.
 */
export function getTotalAmudim(plan) {
  if (plan.type === "full-shas") {
    return MESECHTOS.reduce((sum, m) => sum + (m.dafim - 1) * 2, 0);
  }
  const filtered = MESECHTOS.filter(m => (plan.mesechtos || []).includes(m.name));
  return filtered.reduce((sum, m) => sum + (m.dafim - 1) * 2, 0);
}

/**
 * Estimated completion date given pace and start.
 */
export function getEstimatedEndDate(plan) {
  const total = getTotalAmudim(plan);
  const pace = plan.pace || 1;
  const days = Math.ceil(total / pace);
  const end = new Date(plan.startDate + "T00:00:00");
  end.setDate(end.getDate() + days);
  return end;
}

/**
 * The Official Amud Yomi plan starting May 23 2026.
 * This is the default plan — always available.
 */
export const OFFICIAL_AMUD_YOMI_PLAN = {
  id: "official-amud-yomi",
  title: "Amud Yomi",
  type: "full-shas",
  mesechtos: null,
  startDate: "2026-05-23",
  pace: 1,
  skipDays: [],
  completed: {},
  createdAt: "2026-05-23T00:00:00.000Z",
  isOfficial: true,
};

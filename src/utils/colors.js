/**
 * Unique color palette for process visualization.
 * Colors are assigned deterministically based on process index.
 */
const PROCESS_COLORS = [
  '#6366f1', // indigo
  '#f59e0b', // amber
  '#10b981', // emerald
  '#ef4444', // red
  '#8b5cf6', // violet
  '#06b6d4', // cyan
  '#f97316', // orange
  '#ec4899', // pink
  '#14b8a6', // teal
  '#84cc16', // lime
  '#3b82f6', // blue
  '#a855f7', // purple
];

/**
 * Returns a consistent color for a given process PID.
 * @param {string} pid - Process identifier
 * @param {number} index - Optional index fallback
 */
export function getProcessColor(pid, index = 0) {
  const hash = pid.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return PROCESS_COLORS[(hash + index) % PROCESS_COLORS.length];
}

/**
 * Builds a color map for a list of processes.
 * @param {Array<{pid: string}>} processes
 */
export function buildColorMap(processes) {
  const map = {};
  processes.forEach((p, i) => {
    map[p.pid] = getProcessColor(p.pid, i);
  });
  return map;
}

export { PROCESS_COLORS };

/**
 * Computes aggregate scheduling statistics from process results.
 */

/**
 * @param {Array} processes - Process results with timing metrics
 * @param {number} totalTime - Total simulation time
 * @param {number} cpuUtilization - Pre-computed CPU utilization percentage
 */
export function calculateAggregateStats(processes, totalTime, cpuUtilization = 0) {
  if (!processes || processes.length === 0) {
    return {
      avgWaitingTime: 0,
      avgTurnaroundTime: 0,
      avgResponseTime: 0,
      throughput: 0,
      cpuUtilization: 0,
      totalProcesses: 0,
    };
  }

  const n = processes.length;
  const sumWaiting = processes.reduce((s, p) => s + p.waitingTime, 0);
  const sumTurnaround = processes.reduce((s, p) => s + p.turnaroundTime, 0);
  
  // Only count processes that have started (responseTime >= 0)
  const startedProcesses = processes.filter(p => p.responseTime >= 0);
  const startedCount = startedProcesses.length;
  const sumResponse = startedProcesses.reduce((s, p) => s + p.responseTime, 0);

  const throughput = totalTime > 0 ? n / totalTime : 0;

  return {
    avgWaitingTime: sumWaiting / n,
    avgTurnaroundTime: sumTurnaround / n,
    avgResponseTime: startedCount > 0 ? sumResponse / startedCount : 0,
    throughput,
    cpuUtilization,
    totalProcesses: n,
  };
}

/**
 * Computes CPU utilization from gantt chart segments.
 * @param {Array<{start: number, end: number}>} ganttChart
 * @param {number} totalTime
 */
export function computeCpuUtilization(ganttChart, totalTime) {
  if (totalTime <= 0) return 0;
  const busyTime = ganttChart.reduce((sum, seg) => sum + (seg.end - seg.start), 0);
  return (busyTime / totalTime) * 100;
}

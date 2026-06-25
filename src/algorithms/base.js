/**
 * Shared utilities for CPU scheduling algorithm simulators.
 * Each algorithm produces a timeline of steps for animation.
 */

import { computeCpuUtilization } from '../utils/statistics.js';

/**
 * Creates initial result tracking for each process.
 */
export function initResults(processes) {
  const results = {};
  processes.forEach((p) => {
    results[p.pid] = {
      pid: p.pid,
      arrivalTime: p.arrivalTime,
      burstTime: p.burstTime,
      priority: p.priority,
      completionTime: 0,
      turnaroundTime: 0,
      waitingTime: 0,
      responseTime: -1,
    };
  });
  return results;
}

/**
 * Creates a timeline snapshot for animation.
 */
export function createSnapshot(time, executing, readyQueue, ganttChart, completed) {
  return {
    time,
    executing: executing
      ? { pid: executing.pid, remainingBurst: executing.remainingTime }
      : null,
    readyQueue: readyQueue.map((p) => ({
      pid: p.pid,
      burstTime: p.burstTime,
      priority: p.priority,
      arrivalTime: p.arrivalTime,
      remainingTime: p.remainingTime,
    })),
    ganttChart: [...ganttChart],
    completed: [...completed],
  };
}

/**
 * Adds processes that have arrived by current time to the ready queue.
 */
export function addArrivals(arrivals, arrivalIdx, time, readyQueue, addedSet) {
  while (arrivalIdx < arrivals.length && arrivals[arrivalIdx].arrivalTime <= time) {
    const proc = arrivals[arrivalIdx];
    if (!addedSet.has(proc.pid)) {
      readyQueue.push(proc);
      addedSet.add(proc.pid);
    }
    arrivalIdx++;
  }
  return arrivalIdx;
}

/**
 * Finalizes algorithm output with statistics.
 */
export function finalizeOutput(ganttChart, results, timeline, totalTime) {
  const processes = Object.values(results);
  const cpuUtilization = computeCpuUtilization(ganttChart, totalTime);

  return {
    ganttChart,
    processes,
    timeline,
    totalTime,
    cpuUtilization,
  };
}

/**
 * Sorts ready queue by burst time (ascending) for SJF.
 */
export function sortByBurstTime(queue) {
  queue.sort((a, b) => a.burstTime - b.burstTime || a.arrivalTime - b.arrivalTime);
}

/**
 * Sorts ready queue by remaining time (ascending) for SRTF.
 */
export function sortByRemainingTime(queue) {
  queue.sort((a, b) => a.remainingTime - b.remainingTime || a.arrivalTime - b.arrivalTime);
}

/**
 * Sorts ready queue by priority (ascending — lower is higher priority).
 */
export function sortByPriority(queue) {
  queue.sort((a, b) => a.priority - b.priority || a.arrivalTime - b.arrivalTime);
}

/**
 * Finds the process with shortest remaining time among candidates.
 */
export function findShortestRemaining(candidates) {
  if (candidates.length === 0) return null;
  return candidates.reduce((best, p) =>
    p.remainingTime < best.remainingTime ? p : best
  );
}

/**
 * Finds the highest priority process among candidates.
 */
export function findHighestPriority(candidates) {
  if (candidates.length === 0) return null;
  return candidates.reduce((best, p) =>
    p.priority < best.priority ? p : best
  );
}

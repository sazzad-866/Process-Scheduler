/**
 * Shortest Remaining Time First (SRTF) — Preemptive SJF.
 * At each time unit, the process with smallest remaining time runs.
 */

import {
  initResults,
  createSnapshot,
  addArrivals,
  finalizeOutput,
  findShortestRemaining,
} from './base.js';

export function runSRTF(processes) {
  const procs = processes.map((p) => ({ ...p, remainingTime: p.burstTime }));
  const arrivals = [...procs].sort((a, b) => a.arrivalTime - b.arrivalTime);
  const results = initResults(procs);
  const timeline = [];
  const ganttChart = [];
  const readyQueue = [];
  const completed = new Set();
  const addedSet = new Set();
  let arrivalIdx = 0;
  let time = 0;
  let current = null;
  let ganttStart = 0;

  function selectProcess() {
    const candidates = [...readyQueue];
    if (current) candidates.push(current);

    const best = findShortestRemaining(candidates);
    if (!best) return null;

    if (best === current) return current;

    // Preemption: push current back to ready queue
    if (current && current.remainingTime > 0) {
      ganttChart.push({ pid: current.pid, start: ganttStart, end: time });
      readyQueue.push(current);
    }

    current = best;
    const idx = readyQueue.indexOf(current);
    if (idx !== -1) readyQueue.splice(idx, 1);

    ganttStart = time;
    if (results[current.pid].responseTime < 0) {
      results[current.pid].responseTime = time - current.arrivalTime;
    }
    return current;
  }

  while (completed.size < procs.length) {
    arrivalIdx = addArrivals(arrivals, arrivalIdx, time, readyQueue, addedSet);
    selectProcess();

    if (!current) {
      timeline.push(createSnapshot(time, current, readyQueue, ganttChart, completed));
      time++;
      continue;
    }

    current.remainingTime--;
    time++;

    timeline.push(createSnapshot(time, current, readyQueue, ganttChart, completed));

    if (current.remainingTime === 0) {
      ganttChart.push({ pid: current.pid, start: ganttStart, end: time });
      results[current.pid].completionTime = time;
      results[current.pid].turnaroundTime = time - results[current.pid].arrivalTime;
      results[current.pid].waitingTime =
        results[current.pid].turnaroundTime - results[current.pid].burstTime;
      completed.add(current.pid);
      current = null;
    }

    arrivalIdx = addArrivals(arrivals, arrivalIdx, time, readyQueue, addedSet);
  }

  return finalizeOutput(ganttChart, results, timeline, time);
}

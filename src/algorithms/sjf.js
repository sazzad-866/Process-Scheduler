/**
 * Shortest Job First (SJF) — Non-preemptive scheduling.
 * Selects the process with smallest burst time from ready queue.
 */

import {
  initResults,
  createSnapshot,
  addArrivals,
  finalizeOutput,
  sortByBurstTime,
} from './base.js';

export function runSJF(processes) {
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

  while (completed.size < procs.length) {
    arrivalIdx = addArrivals(arrivals, arrivalIdx, time, readyQueue, addedSet);

    if (!current && readyQueue.length > 0) {
      sortByBurstTime(readyQueue);
      current = readyQueue.shift();
      current.ganttStart = time;
      if (results[current.pid].responseTime < 0) {
        results[current.pid].responseTime = time - current.arrivalTime;
      }
    }

    if (!current) {
      timeline.push(createSnapshot(time, current, readyQueue, ganttChart, completed));
      time++;
      continue;
    }

    current.remainingTime--;
    time++;

    timeline.push(createSnapshot(time, current, readyQueue, ganttChart, completed));

    if (current.remainingTime === 0) {
      ganttChart.push({ pid: current.pid, start: current.ganttStart, end: time });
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

/**
 * First Come First Serve (FCFS) — Non-preemptive scheduling.
 * Processes execute in arrival order.
 */

import {
  initResults,
  createSnapshot,
  addArrivals,
  finalizeOutput,
} from './base.js';

export function runFCFS(processes) {
  const procs = processes.map((p) => ({ ...p, remainingTime: p.burstTime }));
  // Sort by arrival time, preserve original order for ties
  const arrivals = [...procs].sort((a, b) => a.arrivalTime - b.arrivalTime || 
    processes.indexOf(a) - processes.indexOf(b));
  const results = initResults(procs);
  const timeline = [];
  const ganttChart = [];
  const readyQueue = [];
  const completed = new Set();
  const addedSet = new Set();
  let arrivalIdx = 0;
  let time = 0;
  let current = null;

  // Start time at first arrival if not 0
  if (arrivals.length > 0 && arrivals[0].arrivalTime > 0) {
    time = arrivals[0].arrivalTime;
  }

  while (completed.size < procs.length) {
    // Add all processes that have arrived by current time
    arrivalIdx = addArrivals(arrivals, arrivalIdx, time, readyQueue, addedSet);

    // If no process running and ready queue has processes, start the first one
    if (!current && readyQueue.length > 0) {
      current = readyQueue.shift();
      current.ganttStart = time;
      if (results[current.pid].responseTime < 0) {
        results[current.pid].responseTime = time - current.arrivalTime;
      }
    }

    // If no process running, advance time and continue
    if (!current) {
      timeline.push(createSnapshot(time, current, readyQueue, ganttChart, completed));
      time++;
      continue;
    }

    // Execute current process for one time unit
    current.remainingTime--;
    time++;

    // Take snapshot after time increment
    timeline.push(createSnapshot(time, current, readyQueue, ganttChart, completed));

    // If current process completed
    if (current.remainingTime === 0) {
      ganttChart.push({ pid: current.pid, start: current.ganttStart, end: time });
      results[current.pid].completionTime = time;
      results[current.pid].turnaroundTime = time - results[current.pid].arrivalTime;
      results[current.pid].waitingTime =
        results[current.pid].turnaroundTime - results[current.pid].burstTime;
      completed.add(current.pid);
      current = null;
    }

    // Add any new arrivals after time increment
    arrivalIdx = addArrivals(arrivals, arrivalIdx, time, readyQueue, addedSet);
  }

  return finalizeOutput(ganttChart, results, timeline, time);
}

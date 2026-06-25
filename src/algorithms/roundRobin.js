/**
 * Round Robin — Preemptive scheduling with time quantum.
 * Each process gets a fixed time slice before being preempted.
 */

import {
  initResults,
  createSnapshot,
  addArrivals,
  finalizeOutput,
} from './base.js';

export function runRoundRobin(processes, timeQuantum = 2) {
  const quantum = Math.max(1, Number(timeQuantum) || 2);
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
  let quantumUsed = 0;

  function startProcess(proc) {
    current = proc;
    ganttStart = time;
    quantumUsed = 0;
    if (results[proc.pid].responseTime < 0) {
      results[proc.pid].responseTime = time - proc.arrivalTime;
    }
  }

  while (completed.size < procs.length) {
    arrivalIdx = addArrivals(arrivals, arrivalIdx, time, readyQueue, addedSet);

    if (!current && readyQueue.length > 0) {
      startProcess(readyQueue.shift());
    }

    timeline.push(createSnapshot(time, current, readyQueue, ganttChart, completed));

    if (!current) {
      time++;
      continue;
    }

    current.remainingTime--;
    quantumUsed++;
    time++;

    if (current.remainingTime === 0) {
      ganttChart.push({ pid: current.pid, start: ganttStart, end: time });
      results[current.pid].completionTime = time;
      results[current.pid].turnaroundTime = time - results[current.pid].arrivalTime;
      results[current.pid].waitingTime =
        results[current.pid].turnaroundTime - results[current.pid].burstTime;
      completed.add(current.pid);
      current = null;
      quantumUsed = 0;
    } else if (quantumUsed >= quantum) {
      ganttChart.push({ pid: current.pid, start: ganttStart, end: time });
      readyQueue.push(current);
      current = null;
      quantumUsed = 0;
    }

    arrivalIdx = addArrivals(arrivals, arrivalIdx, time, readyQueue, addedSet);
  }

  return finalizeOutput(ganttChart, results, timeline, time);
}

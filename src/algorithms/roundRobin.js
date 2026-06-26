/**
 * Round Robin Scheduling (Preemptive)
 */

import {
  initResults,
  createSnapshot,
  finalizeOutput,
} from "./base.js";

export function runRoundRobin(processes, timeQuantum = 2) {
  const quantum = Math.max(1, Number(timeQuantum) || 2);

  const procs = processes
    .map((p, index) => ({
      ...p,
      originalIndex: index,
      remainingTime: p.burstTime,
    }))
    .sort(
      (a, b) =>
        a.arrivalTime - b.arrivalTime ||
        a.originalIndex - b.originalIndex
    );

  const results = initResults(procs);

  const ganttChart = [];
  const timeline = [];

  const readyQueue = [];

  let completed = 0;
  let nextArrival = 0;
  let time = 0;

  if (procs.length > 0) {
    time = procs[0].arrivalTime;
  }

  while (completed < procs.length) {

    while (
      nextArrival < procs.length &&
      procs[nextArrival].arrivalTime <= time
    ) {
      readyQueue.push(procs[nextArrival]);
      nextArrival++;
    }

    if (readyQueue.length === 0) {
      time++;

      continue;
    }

    const current = readyQueue.shift();

    if (results[current.pid].responseTime === -1) {
      results[current.pid].responseTime =
        time - current.arrivalTime;
    }

    const start = time;

    const executeTime = Math.min(
      quantum,
      current.remainingTime
    );

    for (let i = 0; i < executeTime; i++) {

      timeline.push(
        createSnapshot(
          time,
          current,
          readyQueue,
          ganttChart,
          new Set(
            Object.values(results)
              .filter((p) => p.completionTime > 0)
              .map((p) => p.pid)
          )
        )
      );

      time++;
      current.remainingTime--;

      while (
        nextArrival < procs.length &&
        procs[nextArrival].arrivalTime <= time
      ) {
        readyQueue.push(procs[nextArrival]);
        nextArrival++;
      }

      if (current.remainingTime === 0) break;
    }

    ganttChart.push({
      pid: current.pid,
      start,
      end: time,
    });

    if (current.remainingTime === 0) {

      results[current.pid].completionTime = time;

      results[current.pid].turnaroundTime =
        time - current.arrivalTime;

      results[current.pid].waitingTime =
        results[current.pid].turnaroundTime -
        current.burstTime;

      completed++;

    } else {

      readyQueue.push(current);

    }
  }

  return finalizeOutput(
    ganttChart,
    results,
    timeline,
    time
  );
}
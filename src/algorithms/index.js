/**
 * Algorithm registry — maps algorithm IDs to runner functions.
 */

import { runFCFS } from './fcfs.js';
import { runSJF } from './sjf.js';
import { runSRTF } from './srtf.js';
import { runRoundRobin } from './roundRobin.js';
import { runPriorityNP } from './priorityNonPreemptive.js';
import { runPriorityP } from './priorityPreemptive.js';
import { ALGORITHM_INFO } from '../data/algorithmInfo.js';

export const ALGORITHMS = {
  fcfs: {
    id: 'fcfs',
    name: ALGORITHM_INFO.fcfs.name,
    shortName: ALGORITHM_INFO.fcfs.shortName,
    run: runFCFS,
    requiresQuantum: false,
  },
  sjf: {
    id: 'sjf',
    name: ALGORITHM_INFO.sjf.name,
    shortName: ALGORITHM_INFO.sjf.shortName,
    run: runSJF,
    requiresQuantum: false,
  },
  srtf: {
    id: 'srtf',
    name: ALGORITHM_INFO.srtf.name,
    shortName: ALGORITHM_INFO.srtf.shortName,
    run: runSRTF,
    requiresQuantum: false,
  },
  roundRobin: {
    id: 'roundRobin',
    name: ALGORITHM_INFO.roundRobin.name,
    shortName: ALGORITHM_INFO.roundRobin.shortName,
    run: runRoundRobin,
    requiresQuantum: true,
  },
  priorityNP: {
    id: 'priorityNP',
    name: ALGORITHM_INFO.priorityNP.name,
    shortName: ALGORITHM_INFO.priorityNP.shortName,
    run: runPriorityNP,
    requiresQuantum: false,
  },
  priorityP: {
    id: 'priorityP',
    name: ALGORITHM_INFO.priorityP.name,
    shortName: ALGORITHM_INFO.priorityP.shortName,
    run: runPriorityP,
    requiresQuantum: false,
  },
};

/**
 * Runs a scheduling algorithm by ID.
 * @param {string} algorithmId
 * @param {Array} processes
 * @param {number} timeQuantum - Required for Round Robin
 */
export function runAlgorithm(algorithmId, processes, timeQuantum = 2) {
  const algo = ALGORITHMS[algorithmId];
  if (!algo) {
    throw new Error(`Unknown algorithm: ${algorithmId}`);
  }

  if (algo.requiresQuantum) {
    return algo.run(processes, timeQuantum);
  }
  return algo.run(processes);
}

/**
 * Runs all algorithms for comparison.
 */
export function runAllAlgorithms(processes, timeQuantum = 2) {
  const results = {};
  Object.keys(ALGORITHMS).forEach((id) => {
    try {
      results[id] = runAlgorithm(id, processes, timeQuantum);
    } catch (err) {
      results[id] = { error: err.message };
    }
  });
  return results;
}

export const ALGORITHM_LIST = Object.values(ALGORITHMS);

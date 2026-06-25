/**
 * Sample process datasets for quick testing.
 */

export const SAMPLE_DATASETS = {
  basic: {
    name: 'Basic (4 processes)',
    processes: [
      { pid: 'P1', arrivalTime: 0, burstTime: 5, priority: 2 },
      { pid: 'P2', arrivalTime: 1, burstTime: 3, priority: 1 },
      { pid: 'P3', arrivalTime: 2, burstTime: 8, priority: 4 },
      { pid: 'P4', arrivalTime: 3, burstTime: 6, priority: 3 },
    ],
  },
  mixed: {
    name: 'Mixed Arrivals (5 processes)',
    processes: [
      { pid: 'P1', arrivalTime: 0, burstTime: 4, priority: 3 },
      { pid: 'P2', arrivalTime: 2, burstTime: 6, priority: 1 },
      { pid: 'P3', arrivalTime: 4, burstTime: 2, priority: 2 },
      { pid: 'P4', arrivalTime: 6, burstTime: 5, priority: 4 },
      { pid: 'P5', arrivalTime: 8, burstTime: 3, priority: 1 },
    ],
  },
  priority: {
    name: 'Priority Test (4 processes)',
    processes: [
      { pid: 'P1', arrivalTime: 0, burstTime: 7, priority: 3 },
      { pid: 'P2', arrivalTime: 1, burstTime: 4, priority: 1 },
      { pid: 'P3', arrivalTime: 2, burstTime: 9, priority: 4 },
      { pid: 'P4', arrivalTime: 3, burstTime: 5, priority: 2 },
    ],
  },
  roundRobin: {
    name: 'Round Robin Demo (4 processes)',
    processes: [
      { pid: 'P1', arrivalTime: 0, burstTime: 8, priority: 2 },
      { pid: 'P2', arrivalTime: 1, burstTime: 4, priority: 1 },
      { pid: 'P3', arrivalTime: 2, burstTime: 9, priority: 3 },
      { pid: 'P4', arrivalTime: 3, burstTime: 5, priority: 2 },
    ],
  },
};

export const DEFAULT_SAMPLE = 'basic';

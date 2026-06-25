import { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { SAMPLE_DATASETS, DEFAULT_SAMPLE } from '../data/sampleData.js';
import { runAlgorithm } from '../algorithms/index.js';
import { validateProcessList, validateTimeQuantum } from '../utils/validation.js';
import { calculateAggregateStats } from '../utils/statistics.js';
import { useSimulation } from '../hooks/useSimulation.js';
import { buildColorMap } from '../utils/colors.js';

const SchedulerContext = createContext(null);

export function SchedulerProvider({ children }) {
  const [processes, setProcesses] = useState(
    SAMPLE_DATASETS[DEFAULT_SAMPLE].processes.map((p) => ({ ...p }))
  );
  const [algorithmId, setAlgorithmId] = useState('fcfs');
  const [timeQuantum, setTimeQuantum] = useState(2);
  const [simulationResult, setSimulationResult] = useState(null);
  const [error, setError] = useState(null);

  const timeline = simulationResult?.timeline ?? [];
  const simulation = useSimulation(timeline);

  const colorMap = useMemo(() => buildColorMap(processes), [processes]);

  const aggregateStats = useMemo(() => {
    if (!simulationResult) return null;
    return calculateAggregateStats(
      simulationResult.processes,
      simulationResult.totalTime,
      simulationResult.cpuUtilization
    );
  }, [simulationResult]);

  const addProcess = useCallback((process) => {
    setProcesses((prev) => [...prev, process]);
    setError(null);
  }, []);

  const updateProcess = useCallback((index, updates) => {
    setProcesses((prev) =>
      prev.map((p, i) => (i === index ? { ...p, ...updates } : p))
    );
    setError(null);
  }, []);

  const deleteProcess = useCallback((index) => {
    setProcesses((prev) => prev.filter((_, i) => i !== index));
    setError(null);
  }, []);

  const loadSampleData = useCallback((key = DEFAULT_SAMPLE) => {
    const dataset = SAMPLE_DATASETS[key];
    if (dataset) {
      setProcesses(dataset.processes.map((p) => ({ ...p })));
      setSimulationResult(null);
      simulation.reset();
      setError(null);
    }
  }, [simulation]);

  const resetAll = useCallback(() => {
    setProcesses(SAMPLE_DATASETS[DEFAULT_SAMPLE].processes.map((p) => ({ ...p })));
    setSimulationResult(null);
    simulation.reset();
    setAlgorithmId('fcfs');
    setTimeQuantum(2);
    setError(null);
  }, [simulation]);

  const runSimulation = useCallback(() => {
    const validation = validateProcessList(processes);
    if (!validation.valid) {
      setError(validation.errors.join('; '));
      return false;
    }

    if (algorithmId === 'roundRobin') {
      const qValidation = validateTimeQuantum(timeQuantum);
      if (!qValidation.valid) {
        setError(qValidation.errors.join('; '));
        return false;
      }
    }

    try {
      const result = runAlgorithm(algorithmId, processes, timeQuantum);
      setSimulationResult(result);
      simulation.reset();
      setError(null);
      return true;
    } catch (err) {
      setError(err.message || 'Simulation failed');
      return false;
    }
  }, [processes, algorithmId, timeQuantum, simulation]);

  const value = {
    processes,
    algorithmId,
    setAlgorithmId,
    timeQuantum,
    setTimeQuantum,
    simulationResult,
    error,
    setError,
    colorMap,
    aggregateStats,
    addProcess,
    updateProcess,
    deleteProcess,
    loadSampleData,
    resetAll,
    runSimulation,
    simulation,
    // Live state from current simulation step
    liveState: simulation.currentState,
    displayGantt: simulation.currentState?.ganttChart ?? simulationResult?.ganttChart ?? [],
    displayProcesses: simulationResult?.processes ?? [],
  };

  return (
    <SchedulerContext.Provider value={value}>{children}</SchedulerContext.Provider>
  );
}

export function useScheduler() {
  const ctx = useContext(SchedulerContext);
  if (!ctx) throw new Error('useScheduler must be used within SchedulerProvider');
  return ctx;
}

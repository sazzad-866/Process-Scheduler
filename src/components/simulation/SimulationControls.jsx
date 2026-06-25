import { Play, Pause, StepForward, RotateCcw, Zap } from 'lucide-react';
import { useScheduler } from '../../context/SchedulerContext.jsx';
import { ALGORITHMS } from '../../algorithms/index.js';
import Button from '../common/Button.jsx';
import Card from '../common/Card.jsx';

const SPEED_OPTIONS = [1, 2, 5, 10];

export default function SimulationControls() {
  const {
    algorithmId,
    setAlgorithmId,
    timeQuantum,
    setTimeQuantum,
    runSimulation,
    simulation,
    simulationResult,
  } = useScheduler();

  const { status, speed, setSpeed, play, pause, resume, stepForward, reset } = simulation;
  const algo = ALGORITHMS[algorithmId];

  const handleRun = () => {
    const success = runSimulation();
    if (success) {
      setTimeout(() => play(), 100);
    }
  };

  const handlePlayPause = () => {
    if (!simulationResult) {
      handleRun();
      return;
    }
    if (status === 'playing') pause();
    else if (status === 'paused') resume();
    else if (status === 'completed') {
      reset();
      play();
    } else play();
  };

  return (
    <Card title="Simulation Controls" subtitle="Select algorithm and control execution">
      <div className="space-y-4">
        {/* Algorithm selector */}
        <div>
          <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">
            Scheduling Algorithm
          </label>
          <select
            value={algorithmId}
            onChange={(e) => setAlgorithmId(e.target.value)}
            className="w-full px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:ring-2 focus:ring-primary-500 outline-none"
          >
            {Object.values(ALGORITHMS).map((a) => (
              <option key={a.id} value={a.id}>{a.name}</option>
            ))}
          </select>
        </div>

        {/* Time quantum for Round Robin */}
        {algo?.requiresQuantum && (
          <div>
            <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">
              Time Quantum
            </label>
            <input
              type="number"
              min="1"
              value={timeQuantum}
              onChange={(e) => setTimeQuantum(Number(e.target.value))}
              className="w-full px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:ring-2 focus:ring-primary-500 outline-none"
            />
          </div>
        )}

        {/* Speed control */}
        <div>
          <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">
            <Zap className="w-3 h-3 inline mr-1" />
            Speed: {speed}x
          </label>
          <div className="flex gap-2">
            {SPEED_OPTIONS.map((s) => (
              <button
                key={s}
                onClick={() => setSpeed(s)}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                  speed === s
                    ? 'bg-primary-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {s}x
              </button>
            ))}
          </div>
        </div>

        {/* Control buttons */}
        <div className="flex flex-wrap gap-2">
          <Button onClick={handleRun} variant="success" className="flex-1 sm:flex-none">
            <Play className="w-4 h-4" />
            Run
          </Button>
          <Button
            onClick={handlePlayPause}
            variant="primary"
            disabled={!simulationResult}
            className="flex-1 sm:flex-none"
          >
            {status === 'playing' ? (
              <Pause className="w-4 h-4" />
            ) : (
              <Play className="w-4 h-4" />
            )}
            {status === 'playing' ? 'Pause' : status === 'paused' ? 'Resume' : 'Play'}
          </Button>
          <Button
            onClick={stepForward}
            variant="secondary"
            disabled={!simulationResult || status === 'completed'}
          >
            <StepForward className="w-4 h-4" />
            Step
          </Button>
          <Button onClick={reset} variant="ghost" disabled={!simulationResult}>
            <RotateCcw className="w-4 h-4" />
          </Button>
        </div>

        {/* Status indicator */}
        {simulationResult && (
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
            <span>
              Step {simulation.currentStep + 1} / {simulation.totalSteps}
            </span>
            <span className="flex items-center gap-1.5">
              <span
                className={`w-2 h-2 rounded-full ${
                  status === 'playing'
                    ? 'bg-emerald-500 animate-pulse'
                    : status === 'completed'
                      ? 'bg-slate-400'
                      : status === 'paused'
                        ? 'bg-amber-500'
                        : 'bg-slate-300'
                }`}
              />
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </span>
          </div>
        )}
      </div>
    </Card>
  );
}

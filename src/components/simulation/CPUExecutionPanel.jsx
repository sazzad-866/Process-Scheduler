import { Cpu, Activity } from 'lucide-react';
import { useScheduler } from '../../context/SchedulerContext.jsx';
import { getProcessColor } from '../../utils/colors.js';
import ProgressBar from '../common/ProgressBar.jsx';
import Card from '../common/Card.jsx';

export default function CPUExecutionPanel() {
  const { liveState, colorMap, simulationResult, aggregateStats } = useScheduler();

  const executing = liveState?.executing;
  const time = liveState?.time ?? 0;
  const cpuUtil = aggregateStats?.cpuUtilization ?? simulationResult?.cpuUtilization ?? 0;
  const processes = simulationResult?.processes ?? [];
  const originalBurst = executing
    ? processes.find((p) => p.pid === executing.pid)?.burstTime ?? 1
    : 1;
  const completed = originalBurst - (executing?.remainingBurst ?? 0);
  const color = executing ? colorMap[executing.pid] || getProcessColor(executing.pid) : '#6366f1';

  return (
    <Card title="CPU Execution" subtitle={`Clock time: ${time}`}>
      <div className="flex flex-col sm:flex-row gap-6">
        {/* CPU visual */}
        <div className="flex-shrink-0 flex flex-col items-center">
          <div
            className={`w-28 h-28 rounded-2xl border-2 flex flex-col items-center justify-center transition-all duration-300 ${
              executing ? 'animate-cpu-glow' : ''
            }`}
            style={{
              borderColor: executing ? color : '#e2e8f0',
              backgroundColor: executing ? `${color}10` : 'transparent',
            }}
          >
            <Cpu
              className="w-10 h-10 mb-1"
              style={{ color: executing ? color : '#94a3b8' }}
            />
            {executing ? (
              <span className="font-bold text-lg" style={{ color }}>
                {executing.pid}
              </span>
            ) : (
              <span className="text-sm text-slate-400">IDLE</span>
            )}
          </div>
          <p className="text-xs text-slate-500 mt-2">Processor</p>
        </div>

        {/* Execution details */}
        <div className="flex-1 space-y-4">
          {executing ? (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Process</p>
                  <p className="text-lg font-bold" style={{ color }}>{executing.pid}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Remaining Burst</p>
                  <p className="text-lg font-bold text-slate-900 dark:text-white">
                    {executing.remainingBurst}
                    <span className="text-sm font-normal text-slate-400">
                      / {originalBurst}
                    </span>
                  </p>
                </div>
              </div>
              <ProgressBar
                value={completed}
                max={originalBurst}
                color={color}
                height="h-3"
              />
            </>
          ) : (
            <div className="flex items-center justify-center h-full min-h-[60px]">
              <p className="text-slate-400 dark:text-slate-500">
                {simulationResult ? 'CPU is idle' : 'Run simulation to start'}
              </p>
            </div>
          )}

          {/* CPU Utilization */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                <Activity className="w-3.5 h-3.5" />
                CPU Utilization
              </span>
              <span className="text-sm font-semibold text-slate-900 dark:text-white">
                {cpuUtil.toFixed(1)}%
              </span>
            </div>
            <ProgressBar
              value={cpuUtil}
              max={100}
              color="#10b981"
              showLabel={false}
              height="h-2"
            />
          </div>
        </div>
      </div>
    </Card>
  );
}

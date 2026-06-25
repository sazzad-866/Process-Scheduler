import { Clock, Timer, Hourglass, Zap, TrendingUp, Activity } from 'lucide-react';
import { useScheduler } from '../../context/SchedulerContext.jsx';
import Card from '../common/Card.jsx';

function StatCard({ icon: Icon, label, value, unit, color }) {
  return (
    <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700/50">
      <div
        className="w-10 h-10 rounded-lg flex items-center justify-center"
        style={{ backgroundColor: `${color}20` }}
      >
        <Icon className="w-5 h-5" style={{ color }} />
      </div>
      <div>
        <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
        <p className="text-lg font-bold text-slate-900 dark:text-white">
          {value}
          {unit && <span className="text-sm font-normal text-slate-400 ml-1">{unit}</span>}
        </p>
      </div>
    </div>
  );
}

export default function StatisticsDashboard() {
  const { displayProcesses, aggregateStats, simulationResult } = useScheduler();

  if (!simulationResult) {
    return (
      <Card title="Statistics" subtitle="Performance metrics">
        <p className="text-sm text-slate-400 dark:text-slate-500 text-center py-8">
          Run simulation to view statistics
        </p>
      </Card>
    );
  }

  const stats = aggregateStats;

  return (
    <div className="space-y-4">
      {/* Aggregate stats */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
        <StatCard
          icon={Hourglass}
          label="Avg Waiting Time"
          value={stats.avgWaitingTime.toFixed(2)}
          unit="units"
          color="#6366f1"
        />
        <StatCard
          icon={Clock}
          label="Avg Turnaround Time"
          value={stats.avgTurnaroundTime.toFixed(2)}
          unit="units"
          color="#f59e0b"
        />
        <StatCard
          icon={Timer}
          label="Avg Response Time"
          value={stats.avgResponseTime.toFixed(2)}
          unit="units"
          color="#10b981"
        />
        <StatCard
          icon={TrendingUp}
          label="Throughput"
          value={stats.throughput.toFixed(3)}
          unit="proc/unit"
          color="#ef4444"
        />
        <StatCard
          icon={Activity}
          label="CPU Utilization"
          value={stats.cpuUtilization.toFixed(1)}
          unit="%"
          color="#8b5cf6"
        />
        <StatCard
          icon={Zap}
          label="Total Time"
          value={simulationResult.totalTime}
          unit="units"
          color="#06b6d4"
        />
      </div>

      {/* Per-process table */}
      <Card title="Process Statistics" subtitle="Individual process metrics">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-700">
                <th className="pb-2 pr-4 font-medium">PID</th>
                <th className="pb-2 pr-4 font-medium">Completion</th>
                <th className="pb-2 pr-4 font-medium">Turnaround</th>
                <th className="pb-2 pr-4 font-medium">Waiting</th>
                <th className="pb-2 font-medium">Response</th>
              </tr>
            </thead>
            <tbody>
              {displayProcesses.map((proc) => (
                <tr
                  key={proc.pid}
                  className="border-b border-slate-100 dark:border-slate-800 last:border-0"
                >
                  <td className="py-2.5 pr-4 font-semibold text-slate-900 dark:text-white">
                    {proc.pid}
                  </td>
                  <td className="py-2.5 pr-4 text-slate-600 dark:text-slate-300">
                    {proc.completionTime}
                  </td>
                  <td className="py-2.5 pr-4 text-slate-600 dark:text-slate-300">
                    {proc.turnaroundTime}
                  </td>
                  <td className="py-2.5 pr-4 text-slate-600 dark:text-slate-300">
                    {proc.waitingTime}
                  </td>
                  <td className="py-2.5 text-slate-600 dark:text-slate-300">
                    {proc.responseTime}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

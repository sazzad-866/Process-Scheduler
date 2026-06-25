import { useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { useScheduler } from '../../context/SchedulerContext.jsx';
import { runAllAlgorithms } from '../../algorithms/index.js';
import { calculateAggregateStats } from '../../utils/statistics.js';
import { ALGORITHM_INFO } from '../../data/algorithmInfo.js';
import Card from '../common/Card.jsx';

const CHART_COLORS = {
  avgWaitingTime: '#6366f1',
  avgTurnaroundTime: '#f59e0b',
  avgResponseTime: '#10b981',
  throughput: '#ef4444',
};

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-lg p-3 text-sm">
      <p className="font-semibold text-slate-900 dark:text-white mb-1">{label}</p>
      {payload.map((entry) => (
        <p key={entry.name} style={{ color: entry.color }}>
          {entry.name}: {Number(entry.value).toFixed(2)}
        </p>
      ))}
    </div>
  );
}

export default function ComparisonCharts() {
  const { processes, timeQuantum } = useScheduler();

  const comparisonData = useMemo(() => {
    const results = runAllAlgorithms(processes, timeQuantum);
    return Object.entries(results)
      .filter(([, r]) => !r.error)
      .map(([id, result]) => {
        const stats = calculateAggregateStats(
          result.processes,
          result.totalTime,
          result.cpuUtilization
        );
        return {
          name: ALGORITHM_INFO[id]?.shortName ?? id,
          avgWaitingTime: stats.avgWaitingTime,
          avgTurnaroundTime: stats.avgTurnaroundTime,
          avgResponseTime: stats.avgResponseTime,
          throughput: stats.throughput,
          cpuUtilization: stats.cpuUtilization,
        };
      });
  }, [processes, timeQuantum]);

  if (comparisonData.length === 0) {
    return (
      <Card title="Algorithm Comparison">
        <p className="text-slate-500 text-sm">No data to compare.</p>
      </Card>
    );
  }

  const chartProps = {
    margin: { top: 10, right: 10, left: 0, bottom: 5 },
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Average Waiting Time" subtitle="Lower is better">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={comparisonData} {...chartProps}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-700" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} className="text-slate-500" />
              <YAxis tick={{ fontSize: 11 }} className="text-slate-500" />
              <Tooltip content={<CustomTooltip />} />
              <Bar
                dataKey="avgWaitingTime"
                name="Avg Waiting Time"
                fill={CHART_COLORS.avgWaitingTime}
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Average Turnaround Time" subtitle="Lower is better">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={comparisonData} {...chartProps}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-700" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} className="text-slate-500" />
              <YAxis tick={{ fontSize: 11 }} className="text-slate-500" />
              <Tooltip content={<CustomTooltip />} />
              <Bar
                dataKey="avgTurnaroundTime"
                name="Avg Turnaround Time"
                fill={CHART_COLORS.avgTurnaroundTime}
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Average Response Time" subtitle="Lower is better">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={comparisonData} {...chartProps}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-700" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} className="text-slate-500" />
              <YAxis tick={{ fontSize: 11 }} className="text-slate-500" />
              <Tooltip content={<CustomTooltip />} />
              <Bar
                dataKey="avgResponseTime"
                name="Avg Response Time"
                fill={CHART_COLORS.avgResponseTime}
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Throughput" subtitle="Processes per time unit — higher is better">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={comparisonData} {...chartProps}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-700" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} className="text-slate-500" />
              <YAxis tick={{ fontSize: 11 }} className="text-slate-500" />
              <Tooltip content={<CustomTooltip />} />
              <Bar
                dataKey="throughput"
                name="Throughput"
                fill={CHART_COLORS.throughput}
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Combined overview chart */}
      <Card title="Overview Comparison" subtitle="All metrics side by side">
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={comparisonData} {...chartProps}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-700" />
            <XAxis dataKey="name" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Bar dataKey="avgWaitingTime" name="Avg Waiting" fill={CHART_COLORS.avgWaitingTime} radius={[2, 2, 0, 0]} />
            <Bar dataKey="avgTurnaroundTime" name="Avg Turnaround" fill={CHART_COLORS.avgTurnaroundTime} radius={[2, 2, 0, 0]} />
            <Bar dataKey="avgResponseTime" name="Avg Response" fill={CHART_COLORS.avgResponseTime} radius={[2, 2, 0, 0]} />
            <Bar dataKey="throughput" name="Throughput" fill={CHART_COLORS.throughput} radius={[2, 2, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
}

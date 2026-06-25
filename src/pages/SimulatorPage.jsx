import ProcessInputPanel from '../components/input/ProcessInputPanel.jsx';
import SimulationControls from '../components/simulation/SimulationControls.jsx';
import ReadyQueue from '../components/simulation/ReadyQueue.jsx';
import CPUExecutionPanel from '../components/simulation/CPUExecutionPanel.jsx';
import GanttChart from '../components/charts/GanttChart.jsx';
import StatisticsDashboard from '../components/stats/StatisticsDashboard.jsx';
import AlgorithmInfo from '../components/info/AlgorithmInfo.jsx';

export default function SimulatorPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
          CPU Scheduler Simulator
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Visualize CPU scheduling algorithms with real-time animation and statistics
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Left column — Input & Controls */}
        <div className="xl:col-span-4 space-y-6">
          <ProcessInputPanel />
          <SimulationControls />
          <AlgorithmInfo />
        </div>

        {/* Right column — Visualization */}
        <div className="xl:col-span-8 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <CPUExecutionPanel />
            <ReadyQueue />
          </div>
          <GanttChart />
          <StatisticsDashboard />
        </div>
      </div>
    </div>
  );
}

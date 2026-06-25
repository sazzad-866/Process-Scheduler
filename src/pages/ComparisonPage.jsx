import ComparisonCharts from '../components/charts/ComparisonCharts.jsx';
import ProcessInputPanel from '../components/input/ProcessInputPanel.jsx';

export default function ComparisonPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
          Algorithm Comparison
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Compare all scheduling algorithms side-by-side using the same process set
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-4">
          <ProcessInputPanel />
        </div>
        <div className="xl:col-span-8">
          <ComparisonCharts />
        </div>
      </div>
    </div>
  );
}

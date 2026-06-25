import { CheckCircle, XCircle, Clock, Shield } from 'lucide-react';
import { useScheduler } from '../../context/SchedulerContext.jsx';
import { ALGORITHM_INFO } from '../../data/algorithmInfo.js';
import Card from '../common/Card.jsx';

export default function AlgorithmInfo() {
  const { algorithmId } = useScheduler();
  const info = ALGORITHM_INFO[algorithmId];

  if (!info) return null;

  return (
    <Card title="Algorithm Information" subtitle={info.name}>
      <div className="space-y-5">
        {/* Badges */}
        <div className="flex flex-wrap gap-2">
          <span
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${
              info.preemptive
                ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300'
                : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300'
            }`}
          >
            <Shield className="w-3 h-3" />
            {info.preemptive ? 'Preemptive' : 'Non-preemptive'}
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            <Clock className="w-3 h-3" />
            {info.timeComplexity}
          </span>
        </div>

        {/* Description */}
        <div>
          <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-2">
            Description
          </h4>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {info.description}
          </p>
        </div>

        {/* Advantages */}
        <div>
          <h4 className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wide mb-2 flex items-center gap-1">
            <CheckCircle className="w-3.5 h-3.5" />
            Advantages
          </h4>
          <ul className="space-y-1.5">
            {info.advantages.map((item, i) => (
              <li
                key={i}
                className="text-sm text-slate-600 dark:text-slate-300 flex items-start gap-2"
              >
                <span className="text-emerald-500 mt-1">•</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Disadvantages */}
        <div>
          <h4 className="text-xs font-semibold text-red-600 dark:text-red-400 uppercase tracking-wide mb-2 flex items-center gap-1">
            <XCircle className="w-3.5 h-3.5" />
            Disadvantages
          </h4>
          <ul className="space-y-1.5">
            {info.disadvantages.map((item, i) => (
              <li
                key={i}
                className="text-sm text-slate-600 dark:text-slate-300 flex items-start gap-2"
              >
                <span className="text-red-500 mt-1">•</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Card>
  );
}

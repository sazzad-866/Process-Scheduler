import { Users } from 'lucide-react';
import { useScheduler } from '../../context/SchedulerContext.jsx';
import { getProcessColor } from '../../utils/colors.js';
import Card from '../common/Card.jsx';

export default function ReadyQueue() {
  const { liveState, colorMap } = useScheduler();

  const queue = liveState?.readyQueue ?? [];
  const time = liveState?.time ?? 0;

  return (
    <Card
      title="Ready Queue"
      subtitle={`Waiting processes at t = ${time}`}
      action={
        <div className="flex items-center gap-1.5 text-xs text-slate-500">
          <Users className="w-3.5 h-3.5" />
          {queue.length} waiting
        </div>
      }
    >
      <div className="min-h-[80px] flex items-center">
        {queue.length === 0 ? (
          <p className="text-sm text-slate-400 dark:text-slate-500 italic">
            No processes in ready queue
          </p>
        ) : (
          <div className="flex items-center gap-3 flex-wrap">
            {/* Queue entry arrow */}
            <div className="text-xs text-slate-400 font-mono">HEAD →</div>
            {queue.map((proc, index) => {
              const color = colorMap[proc.pid] || getProcessColor(proc.pid, index);
              return (
                <div
                  key={`${proc.pid}-${index}`}
                  className="animate-queue-in relative group"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div
                    className="px-4 py-3 rounded-xl border-2 shadow-sm transition-transform hover:scale-105"
                    style={{
                      borderColor: color,
                      backgroundColor: `${color}15`,
                    }}
                  >
                    <div className="font-bold text-sm" style={{ color }}>
                      {proc.pid}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      BT: {proc.remainingTime ?? proc.burstTime}
                    </div>
                  </div>
                  {index < queue.length - 1 && (
                    <div className="absolute -right-2 top-1/2 -translate-y-1/2 text-slate-300 dark:text-slate-600 z-10">
                      →
                    </div>
                  )}
                </div>
              );
            })}
            <div className="text-xs text-slate-400 font-mono">→ TAIL</div>
          </div>
        )}
      </div>
    </Card>
  );
}

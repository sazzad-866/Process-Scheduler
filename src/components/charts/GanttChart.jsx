import { useMemo } from 'react';
import { useScheduler } from '../../context/SchedulerContext.jsx';
import { getProcessColor } from '../../utils/colors.js';
import Card from '../common/Card.jsx';

export default function GanttChart() {
  const { displayGantt, colorMap, simulationResult, liveState } = useScheduler();

  const totalTime = simulationResult?.totalTime ?? 0;
  const currentTime = liveState?.time ?? 0;

  const timeMarkers = useMemo(() => {
    if (totalTime <= 0) return [];
    const step = totalTime <= 20 ? 1 : Math.ceil(totalTime / 20);
    const markers = [];
    for (let t = 0; t <= totalTime; t += step) {
      markers.push(t);
    }
    if (markers[markers.length - 1] !== totalTime) {
      markers.push(totalTime);
    }
    return markers;
  }, [totalTime]);

  if (!simulationResult) {
    return (
      <Card title="Gantt Chart" subtitle="Process execution timeline">
        <div className="h-32 flex items-center justify-center text-slate-400 dark:text-slate-500 text-sm">
          Run a simulation to see the Gantt chart
        </div>
      </Card>
    );
  }

  return (
    <Card title="Gantt Chart" subtitle={`Total time: ${totalTime} units`}>
      <div className="space-y-4">
        {/* Timeline ruler */}
        <div className="relative h-6 border-b border-slate-200 dark:border-slate-700">
          {timeMarkers.map((t) => (
            <div
              key={t}
              className="absolute flex flex-col items-center"
              style={{ left: `${(t / totalTime) * 100}%`, transform: 'translateX(-50%)' }}
            >
              <span className="text-[10px] text-slate-400 font-mono">{t}</span>
              <div className="w-px h-2 bg-slate-300 dark:bg-slate-600" />
            </div>
          ))}
          {/* Current time indicator */}
          {currentTime > 0 && (
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-primary-500 z-10"
              style={{ left: `${(currentTime / totalTime) * 100}%` }}
            >
              <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-primary-500" />
            </div>
          )}
        </div>

        {/* Gantt bars */}
        <div className="relative h-14 bg-slate-50 dark:bg-slate-800/50 rounded-lg overflow-hidden">
          {displayGantt.map((segment, index) => {
            const width = ((segment.end - segment.start) / totalTime) * 100;
            const left = (segment.start / totalTime) * 100;
            const color = colorMap[segment.pid] || getProcessColor(segment.pid, index);
            const isActive =
              liveState?.executing?.pid === segment.pid &&
              segment.end === currentTime;

            return (
              <div
                key={`${segment.pid}-${segment.start}-${index}`}
                className={`absolute top-2 bottom-2 rounded-md flex items-center justify-center text-white text-xs font-bold shadow-sm animate-gantt-grow transition-opacity ${
                  segment.start < currentTime ? 'opacity-100' : 'opacity-30'
                }`}
                style={{
                  left: `${left}%`,
                  width: `${width}%`,
                  backgroundColor: color,
                  minWidth: width > 0 ? '24px' : 0,
                  animationDelay: `${index * 0.05}s`,
                  boxShadow: isActive ? `0 0 12px ${color}` : undefined,
                }}
              >
                <span className="truncate px-1">{segment.pid}</span>
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-3 pt-2">
          {Object.entries(colorMap).map(([pid, color]) => (
            <div key={pid} className="flex items-center gap-1.5 text-xs">
              <div
                className="w-3 h-3 rounded-sm"
                style={{ backgroundColor: color }}
              />
              <span className="text-slate-600 dark:text-slate-300">{pid}</span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}

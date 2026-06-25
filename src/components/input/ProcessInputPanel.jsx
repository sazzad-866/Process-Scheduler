import { useState } from 'react';
import { Plus, Trash2, Database, RotateCcw, AlertCircle } from 'lucide-react';
import { useScheduler } from '../../context/SchedulerContext.jsx';
import { SAMPLE_DATASETS } from '../../data/sampleData.js';
import { validateProcess } from '../../utils/validation.js';
import Button from '../common/Button.jsx';
import Card from '../common/Card.jsx';

export default function ProcessInputPanel() {
  const {
    processes,
    addProcess,
    updateProcess,
    deleteProcess,
    loadSampleData,
    resetAll,
    error,
  } = useScheduler();

  const [newProcess, setNewProcess] = useState({
    pid: '',
    arrivalTime: 0,
    burstTime: 1,
    priority: 1,
  });
  const [formError, setFormError] = useState('');

  const handleAdd = () => {
    const existingPids = processes.map((p) => p.pid);
    const validation = validateProcess(newProcess, existingPids);
    if (!validation.valid) {
      setFormError(validation.errors.join(', '));
      return;
    }

    addProcess({
      pid: newProcess.pid.trim(),
      arrivalTime: Number(newProcess.arrivalTime),
      burstTime: Number(newProcess.burstTime),
      priority: Number(newProcess.priority),
    });

    setNewProcess({
      pid: `P${processes.length + 2}`,
      arrivalTime: 0,
      burstTime: 1,
      priority: 1,
    });
    setFormError('');
  };

  return (
    <Card
      title="Process Input"
      subtitle="Define processes for scheduling simulation"
    >
      {(error || formError) && (
        <div className="mb-4 flex items-start gap-2 p-3 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 text-sm">
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
          <span>{formError || error}</span>
        </div>
      )}

      {/* Process table */}
      <div className="overflow-x-auto -mx-1">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-700">
              <th className="pb-2 pr-3 font-medium">PID</th>
              <th className="pb-2 pr-3 font-medium">Arrival</th>
              <th className="pb-2 pr-3 font-medium">Burst</th>
              <th className="pb-2 pr-3 font-medium">Priority</th>
              <th className="pb-2 font-medium w-10"></th>
            </tr>
          </thead>
          <tbody>
            {processes.map((proc, index) => (
              <tr
                key={`${proc.pid}-${index}`}
                className="border-b border-slate-100 dark:border-slate-800 last:border-0"
              >
                <td className="py-2 pr-3">
                  <input
                    type="text"
                    value={proc.pid}
                    onChange={(e) => updateProcess(index, { pid: e.target.value })}
                    className="w-full px-2 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                  />
                </td>
                <td className="py-2 pr-3">
                  <input
                    type="number"
                    min="0"
                    value={proc.arrivalTime}
                    onChange={(e) =>
                      updateProcess(index, { arrivalTime: Number(e.target.value) })
                    }
                    className="w-full px-2 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                  />
                </td>
                <td className="py-2 pr-3">
                  <input
                    type="number"
                    min="1"
                    value={proc.burstTime}
                    onChange={(e) =>
                      updateProcess(index, { burstTime: Number(e.target.value) })
                    }
                    className="w-full px-2 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                  />
                </td>
                <td className="py-2 pr-3">
                  <input
                    type="number"
                    min="1"
                    value={proc.priority}
                    onChange={(e) =>
                      updateProcess(index, { priority: Number(e.target.value) })
                    }
                    className="w-full px-2 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                  />
                </td>
                <td className="py-2">
                  <button
                    onClick={() => deleteProcess(index)}
                    className="p-1.5 rounded-md text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                    aria-label="Delete process"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add new process form */}
      <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-2">
          Add New Process
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <input
            type="text"
            placeholder="PID"
            value={newProcess.pid}
            onChange={(e) => setNewProcess({ ...newProcess, pid: e.target.value })}
            className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:ring-2 focus:ring-primary-500 outline-none"
          />
          <input
            type="number"
            min="0"
            placeholder="Arrival"
            value={newProcess.arrivalTime}
            onChange={(e) =>
              setNewProcess({ ...newProcess, arrivalTime: Number(e.target.value) })
            }
            className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:ring-2 focus:ring-primary-500 outline-none"
          />
          <input
            type="number"
            min="1"
            placeholder="Burst"
            value={newProcess.burstTime}
            onChange={(e) =>
              setNewProcess({ ...newProcess, burstTime: Number(e.target.value) })
            }
            className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:ring-2 focus:ring-primary-500 outline-none"
          />
          <input
            type="number"
            min="1"
            placeholder="Priority"
            value={newProcess.priority}
            onChange={(e) =>
              setNewProcess({ ...newProcess, priority: Number(e.target.value) })
            }
            className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:ring-2 focus:ring-primary-500 outline-none"
          />
        </div>
        <Button onClick={handleAdd} size="sm" className="mt-2" variant="secondary">
          <Plus className="w-4 h-4" />
          Add Process
        </Button>
      </div>

      {/* Actions */}
      <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-2">
          <Database className="w-4 h-4 text-slate-400" />
          <select
            defaultValue=""
            onChange={(e) => {
              if (e.target.value) loadSampleData(e.target.value);
              e.target.value = '';
            }}
            className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:ring-2 focus:ring-primary-500 outline-none"
          >
            <option value="" disabled>Load sample data...</option>
            {Object.entries(SAMPLE_DATASETS).map(([key, dataset]) => (
              <option key={key} value={key}>{dataset.name}</option>
            ))}
          </select>
        </div>
        <Button variant="ghost" size="sm" onClick={resetAll}>
          <RotateCcw className="w-4 h-4" />
          Reset
        </Button>
      </div>
    </Card>
  );
}

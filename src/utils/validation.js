/**
 * Validates a single process input object.
 * @returns {{ valid: boolean, errors: string[] }}
 */
export function validateProcess(process, existingPids = []) {
  const errors = [];

  if (!process.pid || process.pid.trim() === '') {
    errors.push('PID is required');
  } else if (existingPids.includes(process.pid.trim())) {
    errors.push(`PID "${process.pid}" already exists`);
  }

  const arrival = Number(process.arrivalTime);
  if (isNaN(arrival) || arrival < 0) {
    errors.push('Arrival time must be a non-negative number');
  }

  const burst = Number(process.burstTime);
  if (isNaN(burst) || burst <= 0) {
    errors.push('Burst time must be a positive number');
  }

  const priority = Number(process.priority);
  if (isNaN(priority)) {
    errors.push('Priority must be a number');
  }

  return { valid: errors.length === 0, errors };
}

/**
 * Validates the full process list before simulation.
 * @returns {{ valid: boolean, errors: string[] }}
 */
export function validateProcessList(processes) {
  if (!processes || processes.length === 0) {
    return { valid: false, errors: ['At least one process is required'] };
  }

  const errors = [];
  const pids = [];

  processes.forEach((p, i) => {
    const result = validateProcess(p, pids);
    if (!result.valid) {
      errors.push(`Process ${i + 1}: ${result.errors.join(', ')}`);
    }
    if (p.pid) pids.push(p.pid.trim());
  });

  return { valid: errors.length === 0, errors };
}

/**
 * Validates time quantum for Round Robin.
 */
export function validateTimeQuantum(quantum) {
  const q = Number(quantum);
  if (isNaN(q) || q <= 0) {
    return { valid: false, errors: ['Time quantum must be a positive number'] };
  }
  return { valid: true, errors: [] };
}

/**
 * Algorithm metadata for the information panel.
 * Lower priority number = higher priority.
 */

export const ALGORITHM_INFO = {
  fcfs: {
    id: 'fcfs',
    name: 'First Come First Serve (FCFS)',
    shortName: 'FCFS',
    description:
      'FCFS is the simplest CPU scheduling algorithm where processes are executed in the order they arrive in the ready queue. It is non-preemptive — once a process starts, it runs until completion.',
    advantages: [
      'Simple and easy to implement',
      'Fair in terms of arrival order',
      'No starvation',
      'Low overhead — no complex decision logic',
    ],
    disadvantages: [
      'Convoy effect — short processes wait behind long ones',
      'Poor average waiting time',
      'Not suitable for interactive systems',
      'Non-preemptive — poor response time',
    ],
    timeComplexity: 'O(n) — single pass through sorted arrivals',
    preemptive: false,
  },
  sjf: {
    id: 'sjf',
    name: 'Shortest Job First (SJF)',
    shortName: 'SJF',
    description:
      'SJF selects the process with the smallest burst time from the ready queue. It is non-preemptive and provides optimal average waiting time for a given set of processes.',
    advantages: [
      'Optimal average waiting time',
      'Minimizes average turnaround time',
      'Good for batch processing systems',
      'Simple selection criterion',
    ],
    disadvantages: [
      'Requires knowledge of burst times in advance',
      'Long processes may starve',
      'Non-preemptive — poor for interactive workloads',
      'Difficult to predict burst times accurately',
    ],
    timeComplexity: 'O(n log n) — sorting ready queue by burst time',
    preemptive: false,
  },
  srtf: {
    id: 'srtf',
    name: 'Shortest Remaining Time First (SRTF)',
    shortName: 'SRTF',
    description:
      'SRTF is the preemptive version of SJF. At every time unit, the process with the smallest remaining burst time is selected for execution. A running process can be preempted if a new process arrives with a shorter remaining time.',
    advantages: [
      'Optimal average waiting time (preemptive)',
      'Better response time than SJF',
      'Responsive to short incoming processes',
      'Minimizes average turnaround time',
    ],
    disadvantages: [
      'High context switching overhead',
      'Long processes may starve',
      'Requires accurate remaining time tracking',
      'Complex implementation',
    ],
    timeComplexity: 'O(n) per time unit — scan ready queue and current process',
    preemptive: true,
  },
  roundRobin: {
    id: 'roundRobin',
    name: 'Round Robin (RR)',
    shortName: 'Round Robin',
    description:
      'Round Robin assigns a fixed time quantum to each process in cyclic order. If a process does not complete within its quantum, it is preempted and placed at the back of the ready queue.',
    advantages: [
      'Fair allocation — each process gets equal CPU time',
      'Good response time for interactive systems',
      'No starvation',
      'Suitable for time-sharing systems',
    ],
    disadvantages: [
      'Performance depends on time quantum size',
      'Higher context switching overhead',
      'Not optimal for average waiting time',
      'Small quantum increases overhead; large quantum behaves like FCFS',
    ],
    timeComplexity: 'O(1) per scheduling decision — queue operations',
    preemptive: true,
  },
  priorityNP: {
    id: 'priorityNP',
    name: 'Priority Scheduling (Non-preemptive)',
    shortName: 'Priority (NP)',
    description:
      'Processes are scheduled based on priority — lower number means higher priority. The highest priority process in the ready queue is selected. Once running, it executes until completion.',
    advantages: [
      'Important processes get CPU first',
      'Flexible — priorities can reflect business needs',
      'Simple non-preemptive implementation',
      'Good for real-time systems with known priorities',
    ],
    disadvantages: [
      'Low priority processes may starve',
      'Priority inversion possible',
      'Requires careful priority assignment',
      'Non-preemptive — slow response for high-priority late arrivals',
    ],
    timeComplexity: 'O(n) — find max priority in ready queue',
    preemptive: false,
  },
  priorityP: {
    id: 'priorityP',
    name: 'Priority Scheduling (Preemptive)',
    shortName: 'Priority (P)',
    description:
      'Preemptive priority scheduling selects the highest priority process at each time unit. If a higher priority process arrives while another is running, the current process is preempted.',
    advantages: [
      'Immediate response to high-priority processes',
      'Suitable for real-time systems',
      'Flexible priority management',
      'Better than non-preemptive for urgent tasks',
    ],
    disadvantages: [
      'Starvation of low-priority processes',
      'Aging may be needed to prevent starvation',
      'Context switching overhead',
      'Priority assignment is critical and complex',
    ],
    timeComplexity: 'O(n) per time unit — priority comparison across ready queue',
    preemptive: true,
  },
};

export const ALGORITHM_IDS = Object.keys(ALGORITHM_INFO);

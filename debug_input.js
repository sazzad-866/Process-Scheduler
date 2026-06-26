// Calculate expected values for basic sample data
const basicSample = [
  { pid: 'P1', arrivalTime: 0, burstTime: 5, priority: 2 },
  { pid: 'P2', arrivalTime: 1, burstTime: 3, priority: 1 },
  { pid: 'P3', arrivalTime: 2, burstTime: 8, priority: 4 },
  { pid: 'P4', arrivalTime: 3, burstTime: 6, priority: 3 },
];

// FCFS execution
let time = 0;
const results = [];

for (let i = 0; i < basicSample.length; i++) {
  const p = basicSample[i];
  if (time < p.arrivalTime) time = p.arrivalTime;
  const start = time;
  time += p.burstTime;
  const completion = time;
  const turnaround = completion - p.arrivalTime;
  const waiting = turnaround - p.burstTime;
  const response = start - p.arrivalTime;
  
  results.push({
    pid: p.pid,
    arrival: p.arrivalTime,
    burst: p.burstTime,
    completion,
    turnaround,
    waiting,
    response
  });
}

console.log('Basic Sample FCFS Results:');
results.forEach(r => {
  console.log(`${r.pid}: Completion=${r.completion}, Turnaround=${r.turnaround}, Waiting=${r.waiting}, Response=${r.response}`);
});

const avgTurnaround = results.reduce((sum, r) => sum + r.turnaround, 0) / 4;
const avgWaiting = results.reduce((sum, r) => sum + r.waiting, 0) / 4;
const avgResponse = results.reduce((sum, r) => sum + r.response, 0) / 4;

console.log(`\nAverages: Turnaround=${avgTurnaround}, Waiting=${avgWaiting}, Response=${avgResponse}`);
console.log(`Total Time: ${time}`);

// Now test with user's image data
const imageData = [
  { pid: 'P1', arrivalTime: 0, burstTime: 5, priority: 0 },
  { pid: 'P2', arrivalTime: 1, burstTime: 4, priority: 0 },
  { pid: 'P3', arrivalTime: 2, burstTime: 2, priority: 0 },
  { pid: 'P4', arrivalTime: 4, burstTime: 1, priority: 0 },
];

time = 0;
const results2 = [];

for (let i = 0; i < imageData.length; i++) {
  const p = imageData[i];
  if (time < p.arrivalTime) time = p.arrivalTime;
  const start = time;
  time += p.burstTime;
  const completion = time;
  const turnaround = completion - p.arrivalTime;
  const waiting = turnaround - p.burstTime;
  const response = start - p.arrivalTime;
  
  results2.push({
    pid: p.pid,
    arrival: p.arrivalTime,
    burst: p.burstTime,
    completion,
    turnaround,
    waiting,
    response
  });
}

console.log('\n\nImage Data FCFS Results:');
results2.forEach(r => {
  console.log(`${r.pid}: Completion=${r.completion}, Turnaround=${r.turnaround}, Waiting=${r.waiting}, Response=${r.response}`);
});

const avgTurnaround2 = results2.reduce((sum, r) => sum + r.turnaround, 0) / 4;
const avgWaiting2 = results2.reduce((sum, r) => sum + r.waiting, 0) / 4;
const avgResponse2 = results2.reduce((sum, r) => sum + r.response, 0) / 4;

console.log(`\nAverages: Turnaround=${avgTurnaround2}, Waiting=${avgWaiting2}, Response=${avgResponse2}`);
console.log(`Total Time: ${time}`);

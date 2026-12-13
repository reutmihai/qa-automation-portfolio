type Status = "passed" | "failed" | "skipped";

interface TestResult {
  name: string;
  status: Status;
  durationMs: number;
}

const results: TestResult[] = [
  { name: "login works", status: "passed", durationMs: 1200 },
  { name: "checkout total is correct", status: "failed", durationMs: 3400 },
  { name: "logout", status: "skipped", durationMs: 0 },
];

function countByStatus(list: TestResult[], status: Status): number {
  let count = 0;
  for (const r of list) {
    if (r.status === status) {
      count++;
    }
  }
  return count;
}

console.log(`Passed: ${countByStatus(results, "passed")}`);
console.log(`Failed: ${countByStatus(results, "failed")}`);
// countByStatus(results, "broken");
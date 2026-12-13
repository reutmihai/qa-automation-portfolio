//                                 #####       I        #####
//                                 ##### Config de test #####

const baseUrl: string = "url.com";
const timeoutMs: number = 3200;
const headless: boolean = true;
const retries: number = 2;

console.log(
  `Testul ruleaza pe ${baseUrl} cu timeout-ul de ${
    timeoutMs / 1000
  } secunde + ${headless} si ${retries}`
);

//                               #####    II    #####
//                               ##### Browsere #####

type Browser = "chromium" | "firefox" | "webkit";
function getBrowserlabel(b: Browser): string {
  switch (b) {
    case "chromium":
      return "Chrome";
    case "firefox":
      return "Mozilla Firefox";
    case "webkit":
      return "Safari";
  }
}

console.log(getBrowserlabel("chromium"));

//                             #####      III      #####
//                             ##### Durata totala #####

type Status = "passed" | "failed" | "skipped";

interface TestResult {
  name: string;
  status: Status;
  durationMs: number;
  errorMessage?: string;
}

const results: TestResult[] = [
  { name: "login works", status: "passed", durationMs: 1200 },
  {
    name: "checkout total is correct",
    status: "failed",
    durationMs: 3400,
    errorMessage: "Incorrect checkout!",
  },
  { name: "logout", status: "skipped", durationMs: 0 },
  { name: "forget password", status: "passed", durationMs: 2000 },
  { name: "continue as guest", status: "passed", durationMs: 1500 },
];

function totalDuration(list: TestResult[]): number {
  let total = 0;
  for (const r of list) {
    total += r.durationMs;
  }
  return total;
}

const total = totalDuration(results);
console.log(`Durata totala este de ${total / 1000} secunde`);

//                   #####            IV           #####
//                   #####         Pass Rate       #####

function countByStatus(list: TestResult[], status: Status): number {
  let count = 0;
  for (const r of list) {
    if (r.status === status) {
      count++;
    }
  }
  return count;
}

function passRate(list: TestResult[]): number {
  if (list.length === 0) {
    return 0;
  }
  const passed = countByStatus(list, "passed");
  const rate = (passed / list.length) * 100;
  return Number(rate.toFixed(1));
}

console.log(`Pass rate: ${passRate(results)}%`); // 50%
console.log(`Pass rate listă goală: ${passRate([])}%`); // 0%

//                                     ##### V #####
//                                 ##### SLOW TEST #####
function slowestTest(list: TestResult[]): TestResult | undefined {
  let slowest: TestResult | undefined = undefined;
  for (const r of list) {
    if (slowest === undefined || r.durationMs > slowest.durationMs) slowest = r;
  }
  return slowest;
}

const slow = slowestTest(results);
if (slow) {
  console.log(`Cel mai lent test e: ${slow.name}`);
} else {
  console.log("Nu exista teste!");
}

//                                 ##### VI A #####
//                                ##### BUGS #####

interface Bug {
  id: number;
  title: string;
  severity: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
}

const bugs: Bug[] = [
  {
    id: 1,
    title: "App crashes when uploading a photo over 10MB",
    severity: "CRITICAL",
  },
  {
    id: 2,
    title: "Payment fails with valid card on checkout",
    severity: "CRITICAL",
  },
  { id: 3, title: "Login button unresponsive on Android 14", severity: "HIGH" },
  {
    id: 4,
    title: "Cart total not updated after removing item",
    severity: "HIGH",
  },
  {
    id: 5,
    title: "Text overlaps on small screens in settings",
    severity: "MEDIUM",
  },
  { id: 6, title: "Typo in footer: 'Contcat us'", severity: "LOW" },
];

function getUrgentBugs(list: Bug[]): Bug[] {
  return list.filter(
    (bug) => bug.severity === "HIGH" || bug.severity === "CRITICAL"
  );
}

const urgent = getUrgentBugs(bugs);
console.log(`Numarul de bug-uri urgente: ${urgent.length}`);
for (const bug of urgent) {
  console.log(`id: ${bug.id}, title: ${bug.title}, severity: ${bug.severity}`);
}

//                                 ##### VI B #####
//                                ##### BUGS #####

type Severity = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

function countSeverity(bugs: Bug[], severity: Severity): number {
  let count = 0;
  for (const b of bugs) {
    if (b.severity === severity) {
      count++;
    }
  }
  return count;
}

const severities: Severity[] = ["LOW", "MEDIUM", "HIGH", "CRITICAL"];
console.log(`Number of each severity: `);
for (const s of severities) {
  console.log(`${s} - ${countSeverity(bugs, s)}`);
}

//                      ##### VI B #####

interface TestStep {
  action: string;
  expected: string;
  actual?: string;
}

const steps: TestStep[] = [
  {
    action: "Login with standard_user",
    expected: "Products page is shown",
    actual: "Products page is shown",
  },
  {
    action: "Login with locked_out_user",
    expected: "Locked out error is shown",
    actual: "Products page is shown",
  },
  {
    action: "Login with empty password",
    expected: "Password is required error",
    actual: "Password is required error",
  },
  { action: "Logout", expected: "Login page is shown" },
];

function printStep(step: TestStep): void {
  if (step.actual === undefined) {
    console.log(`NOT RUN: ${step.action}`);
  } else if (step.expected === step.actual) {
    console.log(`PASS: ${step.action}`);
  } else {
    console.log(
      `FAIL: ${step.action}, expected "${step.expected}", got "${step.actual}"`
    );
  }
}

for (const step of steps) {
  printStep(step);
}

//                      ##### VII #####
//                 ##### OPTIONAL FIELD #####

function statusIcon(s: Status): string {
  switch (s) {
    case "passed":
      return "✓";
    case "failed":
      return "✗";
    case "skipped":
      return "–";
  }
}

function printResult(r: TestResult): void {
  let line = `${statusIcon(r.status)} ${r.name} (${r.durationMs}ms)`;
  if (r.status === "failed" && r.errorMessage !== undefined) {
    line += ` — ${r.errorMessage}`;
  }
  console.log(line);
}

for (const r of results) {
  printResult(r);
}

//                          ##### VIII #####
//                 ##### SAUCEDEMO USERS TEST #####

type UserType = "standard" | "locked_out" | "problem" | "performance_glitch";

interface User {
  username: string;
  password: string;
  type: UserType;
}

const users: User[] = [
  { username: "standard_user", password: "secret_sauce", type: "standard" },
  { username: "locked_out_user", password: "secret_sauce", type: "locked_out" },
  { username: "problem_user", password: "secret_sauce", type: "problem" },
  {
    username: "performance_glitch_user",
    password: "secret_sauce",
    type: "performance_glitch",
  },
];

function canLogin(user: User): boolean {
  return user.type !== "locked_out";
}

for (const user of users) {
  console.log(
    `username: ${user.username} ${
      canLogin(user) ? "can loggin" : "can not loggin "
    }`
  );
}

//              ##### BONUS #####
let data: unknown = "hello";
// data.toUpperCase(); // data is type of unknown error
if (typeof data === "string") {
  console.log(data.toUpperCase());
}

let anyTest: any = "hello";
console.log(anyTest.toUpperCase());

// any doesnt have a error, because TS is silent, but along running the code may occur errors

// let anyNumber: any = 42;
// console.log(anyNumber.toUpperCase());

// error comes by running

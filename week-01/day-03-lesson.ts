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
  { name: "add item to cart", status: "passed", durationMs: 900 },
];

// Ziua 2: buclă for...of + contor. Ziua 3: o singură linie
const countByStatus = (list: TestResult[], status: Status): number =>
  list.filter((r) => r.status === status).length;

// Ziua 2: buclă + total += ... Ziua 3: reduce
const totalDuration = (list: TestResult[]): number =>
  list.reduce((sum, r) => sum + r.durationMs, 0);

const failedNames = results
  .filter((r) => r.status === "failed")
  .map((r) => r.name);

console.log(`Passed: ${countByStatus(results, "passed")}`); // Passed: 2
console.log(`Total: ${totalDuration(results)}ms`); // Total: 5500ms
console.log(`Failed: ${failedNames.join(", ")}`); // Failed: checkout total is correct

// Exersare
/*
1.La totalDuration, schimbă în (list) => { list.reduce(...) }, adică adaugi acolade fără return. 
Ce afișează acum? Și ce zice npx tsc --noEmit?
Afiseaza Total: undefinedms, practic returneaza undifined datorita parantezelor fara sa scriem return.
npx tsc --noEmit afiseaza "function whose declared type is neither 'undefined', 'void', nor 'any' must return a value."
Deci spune ca nu returneaza nicio valoare, nu i nici definita, nici void si nici any, e o practica rea cu parantezele.

2.Scoate , 0 din reduce și apelează totalDuration([]). Ce se întâmplă la rulare?
Imi spune ca operatorul + nu se poate aplica la tipurile TestResult si number
*/

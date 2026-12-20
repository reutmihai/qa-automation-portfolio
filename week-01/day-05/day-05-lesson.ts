const sleep = (ms: number): Promise<void> =>
    new Promise((resolve) => setTimeout(resolve, ms));
  
  async function loadPage(name: string, ms: number): Promise<string> {
    console.log(`Loading ${name}...`);
     await sleep(ms);
     // within await doesn't exist any deelay of displaying, all are instant
    return `${name} loaded`;
  }
  
  async function main(): Promise<void> {
    // 'await' expressions are only allowed within async functions and at the top levels of modules.
    console.log("Start");
  
    const login = await loadPage("Login", 500);
    // within this await it display only the promise as well: Promise { <pending }
    console.log(login);
  
    const products = await loadPage("Products", 300);
    console.log(products);
  
    console.log("End");
  }
  
  main();
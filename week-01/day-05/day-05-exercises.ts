// I
const sleep = (ms: number): Promise<void> =>
    new Promise((resolve) => setTimeout(resolve, ms));
  
  async function loadPage(name: string, ms: number): Promise<string> {
    console.log(`Loading ${name}...`);
    await sleep(ms);
    return `${name} loaded`;
  }
  
  async function loginPage(username: string): Promise<string> {
      await sleep(200);
      if(username === "locked_out_user") {
          throw new Error("Epic sadface: Sorry, this user has been locked out.");
      }
      return `Succesfuly logged in! Welcome ${username}`;
  }
  
  interface ApiUser {
      id: number,
      name: string,
      email: string
  };
  
  async function getUser(id: number):Promise<ApiUser | undefined> {
      const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
      if(!response.ok){
          console.log(response.status);
          return undefined;
      }
     return (await response.json()) as ApiUser;
  }
  
  
  
  async function main(): Promise<void> {
    const start = Date.now();
    const login = await loadPage("Login", 500);
    console.log(login);
  
  // II
    const products = await loadPage("Product", 300);
    console.log(products);
  
    const cart = await loadPage("Cart", 200);
    console.log(cart);
  
    console.log("Total duration: ", Date.now() - start);
  
  // III
  const parallelStart = Date.now();
  
  const results = await Promise.all([
      loadPage("Login", 500),
      loadPage("Product", 300),
      loadPage("Cart", 200)
  ]);
  
  console.log(results);
  console.log("Parallel duration:", Date.now() - parallelStart);
  
  // IV
  const users = ["standard_user", "locked_out_user"];
  
  for (const user of users) {
    try {
      const result = await loginPage(user);
      console.log(result);
    } catch (error) {
      if (error instanceof Error) {
        console.log(error.message);
      }
    } finally {
      console.log("Login attempt finished");
    }
  }
  
  // V
  const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
  console.log("Status:", response.status);
  
  const user = (await response.json()) as ApiUser;
  console.log(user.name, user.email);
  
  // VI
  const usersResponse = await fetch("https://jsonplaceholder.typicode.com/users");
  console.log("Status:", usersResponse.status);
  
  const apiUsers = (await usersResponse.json()) as ApiUser[];
  console.log(apiUsers.length, apiUsers.map((u)=>u.name).join(", "));
  
  // VII
  const found = await getUser(1);
  if (found) {
    console.log(found.name);
  } else {
    console.log("User 1 not found");
  }
  
  const missing = await getUser(9999);
  if (missing) {
    console.log(missing.name);
  } else {
    console.log("User 9999 not found");
  }
  
  
  }
  main();
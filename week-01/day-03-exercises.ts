interface Product {
  name: string;
  price: number;
  inStock: boolean;
}

const products: Product[] = [
  { name: "Sauce Labs Backpack", price: 29.99, inStock: true },
  { name: "Sauce Labs Bike Light", price: 9.99, inStock: true },
  { name: "Sauce Labs Bolt T-Shirt", price: 15.99, inStock: true },
  { name: "Sauce Labs Fleece Jacket", price: 49.99, inStock: false },
  { name: "Sauce Labs Onesie", price: 7.99, inStock: true },
  { name: "Test.allTheThings() T-Shirt (Red)", price: 15.99, inStock: false },
];

//                         # I #
//        # PRODUCTS NAME & NUMBER OF TOTAL PRODUCTS #

const getNames = (products: Product[]): string[] => products.map((r) => r.name);
const names = getNames(products);
console.log(`Products: ${names.length}: ${names.join(", ")}`);

//                       ##  II  ##
//                  ## FORMATED PRICES ##

const formatPrices = (products: Product[]): string[] =>
  products.map((p) => "$" + p.price.toFixed(2));
const prices = formatPrices(products);
console.log(`${prices.join(", ")}`);

//                ###  III  ###
//        ###   ACCESIBILE PRODUCTS   ###

const getAffordable = (products: Product[], maxPrice: number): Product[] =>
  products.filter((p) => p.price <= maxPrice);
const resultList = getAffordable(products, 16);
console.log(
  `Under $16 (${resultList.length} items):`,
  getNames(resultList).join(", ")
);

//             #### IV ####
//        #### FIND BY NAME ####

const findByName = (products: Product[], name: string): Product | undefined =>
  products.find((p) => p.name === name);

const printSearch = (name: string): void => {
  const product = findByName(products, name);
  if (product !== undefined)
    console.log(`Found: ${product.name} - $${product.price.toFixed(2)}`);
  else console.log(`Product not found: ${name}`);
};
printSearch("Sauce Labs Onesie");
printSearch("Sauce Labs Hat");

//        #####   V   #####
//      ##### TOTAL CART #####
const myCart = [
  "Sauce Labs Backpack",
  "Sauce Labs Bike Light",
  "Sauce Labs Bolt T-Shirt",
];
const shoppingList = products.filter((r) => myCart.includes(r.name));
console.log(shoppingList);

const cartTotal = (shoppingList: Product[]): number =>
  shoppingList.reduce((sum, p) => sum + p.price, 0);

console.log(`$${cartTotal(shoppingList).toFixed(2)}`);

//         ######   VI   ######
//   ###### SUMMARY OF CHECKOUT ######

interface CheckoutSummary {
  itemTotal: number;
  tax: number;
  total: number;
}

const getSummary = (myCart: Product[], taxRate = 0.08): CheckoutSummary => {
  const itemTotal = cartTotal(myCart);
  const tax = Number((itemTotal * taxRate).toFixed(2));
  const total = Number((itemTotal + tax).toFixed(2));
  return { itemTotal, tax, total };
};

const printSummary = (s: CheckoutSummary): void => {
  console.log(
    `Item total: $${s.itemTotal.toFixed(2)} | Tax: $${s.tax.toFixed(
      2
    )} | Total: $${s.total.toFixed(2)}`
  );
};

printSummary(getSummary(shoppingList, 0.08));
printSummary(getSummary(shoppingList, 0.19));

//          #######   VII   #######
//      #######   PRICE SORT   #######

const sortedList = [7.99, 9.99, 15.99, 15.99, 29.99, 49.99];
const getPrices = (products: Product[]): number[] =>
  products.map((p) => p.price);
console.log(getPrices(products));
const isSortedAscending = (prices: number[]): boolean => {
  return prices.every((p, i) => {
    const prev = prices[i - 1];
    return prev === undefined || prev <= p;
  });
};

console.log("Sorted list is sorted:", isSortedAscending(sortedList));
console.log("Product list is sorted:", isSortedAscending(getPrices(products)));

//                 ########   VIII   ########
//               ########    Chairing   ########

const getCheapInStockNames = (products: Product[]): string[] =>
  products
    .filter((p) => p.inStock === true && p.price < 20)
    .map((p) => p.name.toUpperCase());
getCheapInStockNames(products).forEach((t) => console.log(`- ${t}`));


//              BONUS 1
const anyOutOfStock = (products: Product[]): boolean =>
  products.some((p) => !p.inStock);

console.log("Any product out of stock?", anyOutOfStock(products));


//             BONUS 2
const allInStock = (products: Product[]): boolean =>
  products.every((p) => p.inStock);

console.log("All products in stock?", allInStock(products));


//             BONUS 3
const outOfStockItems = (products: Product[]): number => 
  products.filter((p)=> !p.inStock).length;

console.log("Out of stock count:", outOfStockItems(products));

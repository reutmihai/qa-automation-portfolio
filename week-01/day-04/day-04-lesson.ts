interface CartItem {
    name: string;
    price: number;
  }
  
  class Cart {
    private items: CartItem[] = [];
  
    addItem(name: string, price: number): void {
      this.items.push({ name, price });
    }
  
    removeItem(name: string): void {
      this.items = this.items.filter((i) => i.name !== name);
    }
  
    getCount(): number {
      // return items.length;
      /*
      Cannot find name 'items'. Did you mean the instance member 'this.items'?
      We only can have access to items using this.items, which means the curent item.
      */
      return this.items.length;
    }
  
    getTotal(): number {
      return this.items.reduce((sum, i) => sum + i.price, 0);
    }
  }
  
  const cart = new Cart();
  const cart2 = new Cart()
  cart.addItem("Sauce Labs Backpack", 29.99);
  cart.addItem("Sauce Labs Bike Light", 9.99);
  cart.addItem("Sauce Labs Onesie", 7.99);
  console.log(`Items: ${cart.getCount()}, total: $${cart.getTotal().toFixed(2)}`);   // Items: 3, total: $47.97
  
  cart.removeItem("Sauce Labs Bike Light");
  console.log(`Items: ${cart.getCount()}, total: $${cart.getTotal().toFixed(2)}`);   // Items: 2, total: $37.98
  console.log("Cart 2 getCount:", cart2.getCount());
  /*
  getCount its 0 because we declarated a new cart with 0 items, so the length of new cart is 0, we have to add item with help of 
  cart2.addItem.
  */

  // console.log(cart.items);
  /*
  Property 'items' is private and only accessible within class 'Cart'.
  Property items is declared as private, just class methods had access.
  */


  
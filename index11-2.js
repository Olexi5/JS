"use strict";
// const restaurant = {
//   name: "Chinanay",
//   cuisine: "asian",
//   address: "Leontovycha St, 6a, Kyiv",
//   rating: 4.7,
//   changeInfo(address, rating) {
//     this.address = address;
//     this.rating = rating
//   },
// };
// restaurant.changeInfo("Lalala", 5.0)
// console.log(restaurant)

// { name: '🍎', price: 50 }
// { name: '🍇', price: 70 }
// { name: '🍋', price: 60 }
// { name: '🍓', price: 110 }

// const cart = {
//   items: [],
//   getItems() {
//     return this.items;
//   },
//   add(product) {
//     for (let i = 0; i < this.items.length; i++) {
//       if (this.items[i].name === product.name) {
//         this.items[i].quantity++;
//         return;
//       }
//     }
//     this.items.push({
//       name: product.name,
//       price: product.price,
//       quantity: 1,
//     });
//   },
//   remove(productName) {
//     let newItems = [];
//     for (let i = 0; i < this.items.length; i++) {
//       if (this.items[i].name !== productName) {
//         newItems.push(this.items[i]);
//       }
//     }
//     this.items = newItems;
//   },
//   clear() {
//     this.items = [];
//   },
//   countTotalPrice() {
//     let total = 0;
//     for (let i = 0; i < this.items.length; i++) {
//       total += this.items[i].price * this.items[i].quantity;
//     }
//     return total;
//   },
//   increaseQuantity(productName) {
//     for (let item of this.items) {
//       if (productName === item.name) {
//         item.quantity++;
//         return;
//       }
//     }
//   },
//   decreaseQuantity(productName) {
//     for (let item of this.items) {
//       if (productName === item.name) {
//         item.quantity--;
//         return
//       }
//       if (item.quantity = 0) {
//         this.remove(productName);
//         return
//       }
//     }
//   },
// };

// cart.add({ name: "🍎", price: 50 });
// cart.add({ name: "🍎", price: 50 });
// cart.add({ name: "🍎", price: 50 });
// cart.add({ name: "🍇", price: 70 });
// cart.add({ name: "🍋", price: 60 });
// cart.add({ name: "🍓", price: 110 });
// cart.remove("🍋");
// cart.decreaseQuantity("🍎");
// cart.increaseQuantity("🍓");
// console.log(cart.getItems());
// console.log(cart.countTotalPrice());

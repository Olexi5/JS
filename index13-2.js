"use strict";
//EXERCISES ON DESTRUCTURING

// const harry = {
//   name: "Harry",
//   surname: "Potter",
//   skills: ["parceltongue", "quidich", "stayed alive"],
//   spells: ["Expeliarmus", "Expecto Patronum", "Crucio"],
//   friends: ["Hermione", "Ron", "Jinny"],
// };
// const {
//   name,
//   surname,
//   skills: [skill1, skill2, skill3],
//   spells: [spell1, spell2, spell3],
//   friends: [friend1, friend2, friend3],
// } = harry;
// console.log(surname)
// console.log(friend3);

// const person = {
//   name: "John",
//   emails: ["john@gmail.com", "john@example.com", "john123@yahoo.com"],
// };
// const getFirstEmail = (obj) => {
//     const {name, emails: [email1, email2, email3]} = person
//     return email1
// }
// console.log(getFirstEmail(person));

// const data = {
//   users: [
//     { name: "John", age: 25 },
//     { name: "Jane", age: 17 },
//     { name: "Bob", age: 30 },
//     { name: "Alice", age: 20 },
//   ],
// };
// function getAdultUsers({users}){
//     let newArr =[]
//     for(const{name, age} of users){
//          if(age>18){
//             newArr.push({name, age})
//          }
//     }
//     return newArr
// }
// console.log(getAdultUsers(data));

// const OrderStatus = {
//   CREATED: "created",
//   CANCELLED: "cancelled",
//   COMPLETED: "completed",
// };
// const store = {
//   orders: [
//     { id: "abc", amount: 30, status: OrderStatus.CREATED },
//     { id: "def", amount: 50, status: OrderStatus.CREATED },
//   ],

//   /*
//    * Створює і повертає нове замовлення
//    */
//   createOrder(amount) {
//     return {
//       id: Math.random.toString(36).slice(2, 5),
//       amount,
//       status: OrderStatus.CREATED,
//     };
//   },

//   /*
//    * Додає нове замовлення в список orders
//    */
//   addOrder(amount) {
//     this.orders.push(this.createOrder(amount));
//   },

//   /*
//    * Скасовує замовлення по id (змінює статус на CANCELLED)
//    */
//   cancelOrder(id) {
//     for (let item of this.orders) {
//       if (item.id === id) {
//         item.status = OrderStatus.CANCELLED;
//         return;
//       }
//     }
//     console.log("this order doesn't exist");
//   },

//   /*
//    * Завершує замовлення по id (змінює статус на COMPLETED)
//    */
//   completeOrder(id) {
//     for (let item of this.orders) {
//       if (item.id === id) {
//         item.status = OrderStatus.COMPLETED;
//         return;
//       }
//     }
//     console.log("this order doesn't exist");
//   },

//   /*
//    * Повертає замовлення по id
//    */
//   getOrderById(id) {
//     for (let item of this.orders) {
//       if (item.id === id) {
//         return item;
//       }
//     }
//     return null;
//   },

//   /*
//    * Повертає загальну суму замовлень
//    * з певним статусом (наприклад тільки completed)
//    */
//   getTotalAmountByStatus(status) {
//     let sum = 0;
//     for (let item of this.orders) {
//       if (item.status === status) {
//         sum += item.amount;
//       }
//     }
//     return sum
//   },

//   /*
//    * Повертає кількість замовлень певного статусу
//    */
//   getOrderCountByStatus(status) {
//     let count = 0;
//     for (let item of this.orders) {
//       if (item.status === status) {
//         count += 1;
//       }
//     }
//     return count;
//   },
// };
// store.addOrder(60);
// store.cancelOrder("abc");
// store.completeOrder("def");
// console.log(store.getOrderById("abc"));
// console.log(store.getTotalAmountByStatus("created"))
// console.log(store.getOrderCountByStatus("created"));
// console.log(store.orders);

// const musicLibrary = {
//   count: 2,
//   artists: [
//     {
//       name: "The Beatles",
//       albums: [
//         {
//           title: "Sgt. Pepper's Lonely Hearts Club Band",
//           year: 1967,
//           tracks: [
//             { title: "With a Little Help from My Friends", duration: "2:44" },
//             { title: "Lucy in the Sky with Diamonds", duration: "3:28" },
//             { title: "A Day in the Life", duration: "5:33" },
//           ],
//         },
//         {
//           title: "Abbey Road",
//           year: 1969,
//           tracks: [
//             { title: "Come Together", duration: "4:19" },
//             { title: "Something", duration: "3:01" },
//             { title: "Here Comes the Sun", duration: "3:06" },
//           ],
//         },
//       ],
//     },
//     {
//       name: "Pink Floyd",
//       albums: [
//         {
//           title: "The Wall",
//           year: 1979,
//           tracks: [
//             { title: "Another Brick in the Wall, Part 2", duration: "3:59" },
//             { title: "Comfortably Numb", duration: "6:23" },
//             { title: "Hey You", duration: "4:40" },
//           ],
//         },
//         {
//           title: "Dark Side of the Moon",
//           year: 1973,
//           tracks: [
//             { title: "Speak to Me/Breathe", duration: "3:58" },
//             { title: "Time", duration: "7:06" },
//             { title: "Money", duration: "6:22" },
//           ],
//         },
//       ],
//     },
//   ],
// };
// const {
//   count,
//   artists: [
//     {
//       name: Bname,
//       albums: [
//         {
//           title: Btitle1,
//           year: Byear1,
//           tracks: [
//             { title: B1title1, duration: B1dur1 },
//             { title: B1title2, duration: B1dur2 },
//             { title: B1title3, duration: B1dur3 },
//           ],
//         },
//         {
//           title: Btitle2,
//           year: Byear2,
//           tracks: [
//             { title: B2title1, duration: B2dur1 },
//             { title: B2title2, duration: B2dur2 },
//             { title: B2title3, duration: B2dur3 },
//           ],
//         },
//       ],
//     },
//     {
//       name: Fname,
//       albums: [
//         {
//           title: Ftitle1,
//           year: Fyear1,
//           tracks: [
//             { title: F1title1, duration: F1dur1 },
//             { title: F1title2, duration: F1dur2 },
//             { title: F1title3, duration: F1dur3 },
//           ],
//         },
//         {
//           title: Ftitle2,
//           year: Fyear2,
//           tracks: [
//             { title: F2title1, duration: F2dur1 },
//             { title: F2title2, duration: F2dur2 },
//             { title: F2title3, duration: F2dur3 },
//           ],
//         },
//       ],
//     },
//   ]
// } = musicLibrary;
// console.log(B1title1);
// console.log(F2dur3)

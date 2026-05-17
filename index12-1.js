"use strict";
// const book = {
//   title: "Six of crows",
//   author: "Li Bardugo",
//   genre: "fantasy",
//   year: 2015,
//   updateProperties(key, value) {
//     this[key] = value;
//   },
// };
// //for in - loops through the keys of an object
// for (let key in book) {
//     console.log(key)
//     console.log(book[key])
// }

// //object.keys - array with keys
// const keys = Object.keys(book)
// console.log(keys)

// //object.values - array with values
// const values = Object.values(book)
// console.log(values)

// //object.entries - array with entries
// const entries = Object.entries(book)
// console.log(entries)

// for(let items of entries){
// let key = items[0]
// let value = items[1]
// console.log(`key - ${key}, value - ${value}`)
// }

// // ... - spred used for:
// // copying
// // adding numbers
// // connecting arrays
// const arr = [1,2,3,4,5]
// const arr2 = [6,7,8,9]
// const copy = [...arr]
// const concat = [...arr, ...arr2]
// const add = [-2,-1,0, ...arr]
// console.log(copy===arr)

// const book = {
//   title: "Six of crows",
//   author: "Li Bardugo",
//   genre: "fantasy",
//   year: 2015,
//   updateProperties(key, value) {
//     this[key] = value;
//   },
// }
// const copyBook = {...book}
// const updateBook = {...book, year:2020}
// const word = 'WORD'
// console.log([...word])

// //primitives are copied by value
// let a=1
// let b=a
// console.log(a===b)//true

// //objects are copied by reference
// const user = {
//   name: "Petro",
// };
// const user1 = user
// user1.name = "Oksana"
// console.log(user)
// //console.log(user1 === user) //true

// //deep copy
// //method 1
// let copyUser = structuredClone(user) - new method for deep copy, works in modern browsers
// copyUser.name = "Oksana"
// console.log(user)
// //method 2
// let copyUser2 = JSON.parse(JSON.stringify(user)) - old method for deep copy, works in all browsers, but doesn't work with functions and symbols
// copyUser2.name = "Oksana"
// console.log(user)

// const user = {
//   name: "Petro",
//   skills: ["html", "css", "js"],
//   expirience: 2,
//   isAvailable: true,
//   _interview: false,
//   age: 30,
//   aaa:{
//     a1:'1'
//   }
// };
// let shallowCopy = {...user}
// let deepCopy = structuredClone(user)
// console.log(shallowCopy)
// console.log(deepCopy)

// EXERCISES
// const goods = {
//   apples: 6,
//   grapes: 3,
//   bread: 4,
//   cheese: 7,
// };
// let sum = 0
// for(let key in goods){
//     sum+=goods[key]
// }
// console.log(sum)

// const friends = [
//   { name: "Mango", online: false },
//   { name: "Kiwi", online: true },
//   { name: "Poly", online: false },
//   { name: "Ajax", online: false },
// ];
// const findFriendByName = (arr, name) => {
//   let message = "";
//   for (let obj of arr) {
//     if (obj.name === name) {
//       message = `${obj.name} online - ${obj.online}`;
//       break
//     } else {
//       message = "No such friend"
//     }
//   }
//   return message;
// };
// console.log(findFriendByName(friends, "Poly"));
// console.log(findFriendByName(friends, "Chelsy"));

// const names = (arr) => {
//   let namesArr = [];
//   for (let obj of arr) {
//     namesArr.push(obj.name);
//   }
//   return namesArr;
// };
// console.log(names(friends));

// const isOnline = (arr) => {
//   let frOnline = [];
//   for (let obj of arr) {
//     obj.online === true? frOnline.push(obj.name) : false
//   }
//   return frOnline;
// };
// console.log(isOnline(friends));

// const products = [
//   { name: "Apple", price: 30, category: "fruits", stock: 10 },
//   { name: "Banana", price: 20, category: "fruits", stock: 5 },
//   { name: "Carrot", price: 15, category: "vegetables", stock: 8 },
//   { name: "Potato", price: 10, category: "vegetables", stock: 20 },
//   { name: "Milk", price: 40, category: "dairy", stock: 0 },
// ];
// function getTotalPriceByCategory(arr, category) {
//   let sum = 0;
//   for (let item of arr) {
//     if (item.category === category && item.stock>0) {
//       sum += item.price*item.stock;
//     }
//   }
//   return sum
// }
// console.log(getTotalPriceByCategory(products, "fruits"));

// console.log(getTotalPriceByCategory(products, "vegetables"));

// console.log(getTotalPriceByCategory(products, "dairy"));

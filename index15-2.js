"use strict";
// const numbers = [1, 2, 3, 4, 5, 6, 7, 8];
// const newArr = numbers
//   .filter((a) => a % 2 === 0)
//   .map((a) => a * 2)
//   .reverse();
// console.log(newArr);

// const nums = [1,7,4,80,2,30,5,0]
// nums.sort((a,b)=>a-b)
// console.log(nums)

// const players = [
//   { id: "player-1", name: "Mango", timePlayed: 310, points: 54, online: false },
//   { id: "player-2", name: "Poly", timePlayed: 470, points: 92, online: true },
//   { id: "player-3", name: "Kiwi", timePlayed: 230, points: 48, online: true },
//   { id: "player-4", name: "Ajax", timePlayed: 150, points: 71, online: false },
//   { id: "player-5", name: "Chelsy", timePlayed: 80, points: 48, online: true },
// ];
// const points = players.reduce((acc, val)=> acc+val.points, 0)
// console.log(points)

// const cart = [
//   { label: "Apples", price: 100, quantity: 2 },
//   { label: "Bananas", price: 120, quantity: 3 },
//   { label: "Lemons", price: 70, quantity: 4 },
// ];
// const sum = cart.reduce((acc, val) => acc+val.price*val.quantity, 0)
// console.log(sum)

// const arr = [
//   { name: "John", age: 32 },
//   { name: "Jane", age: 26 },
//   { name: "Mike", age: 42 },
//   { name: "Emily", age: 29 },
// ];
// const sorted = arr.sort((a,b)=> a.name.localeCompare(b.name))
// console.log(sorted)

//flatmap
// const tweets = [
//   { id: "000", likes: 5, tags: ["js", "nodejs"] },
//   { id: "001", likes: 2, tags: ["html", "css"] },
//   { id: "002", likes: 17, tags: ["html", "js", "nodejs"] },
//   { id: "003", likes: 8, tags: ["css", "react"] },
//   { id: "004", likes: 0, tags: ["js", "nodejs", "react"] },
// ];
// const tag = tweets.flatMap(tweet => tweet.tags)
// const obj = tag.reduce((acc, val) => {
//     if(acc[val]){
//         acc[val]+=1
//     }else{
//         acc[val] =1
//     }
//     return acc
// }, {})
// console.log(obj)
// console.log(tag)

// const products = [
//   { name: "Product 1", price: 100, quantity: 5 },
//   { name: "Product 2", price: 50, quantity: 10 },
//   { name: "Product 3", price: 200, quantity: 2 },
//   { name: "Product 4", price: 50, quantity: 5 },
// ];
// const sort = products.sort((a,b)=>{
//     if(a.price!==b.price){
//         return a.price-b.price
//     }
//     return a.quantity-b.quantity
// })
// console.log(sort)

// const num = [1,2,3,4,5,6,7,8]
// const av = num.reduce((acc, val) => acc+val, 0)/num.length
// console.log(av)

// const arr2 = [
//   { name: "apple", value: 2 },
//   { name: "banana", value: 3 },
//   { name: "orange", value: 4 },
// ];
// const obj = arr2.reduce((acc, val) => {
//   acc[val.name] = val.value;
//   return acc;
// }, {});
// console.log(obj);

// const items = [
//   { name: "Item A", popularity: 5 },
//   { name: "Item C", popularity: 2 },
//   { name: "Item D", popularity: 3 },
//   { name: "Item B", popularity: 5 },
// ];
// const sort = items.sort((a,b) =>{
//     if(a.popularity!==b.popularity){
//         return b.popularity-a.popularity
//     }
//     return a.name.localeCompare(b.name)
// })
// console.log(sort)

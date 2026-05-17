"use strict";
// const numbers = [1, 2, 3, 4];
// const friends = [
//   { id: "001", name: "Mango", online: false, fr: 5 },
//   { id: "002", name: "Kiwi", online: true, fr: 10 },
//   { id: "003", name: "Poly", online: false, fr: 3 },
//   { id: "004", name: "Ajax", online: false, fr: 1 },
// ];
//arr.method((previousValue(accamulator), currentValue, index, current array)=> {action, output}, acc for the first value)
// const sum = numbers.reduce((acc, value) => acc+value, 0)
// console.log(sum)

// const sum = numbers.reduce((acc, value) => {
//   acc.push(value * 2);
//   return acc
// }, []);
// console.log(sum);

// const Friends = friends.reduce((acc, val) => acc+val.fr, 0)
// console.log(Friends)

// const countFriends = (arr, name) =>
//   arr.reduce((acc, val) => acc + val[name], 0);
// console.log(countFriends(friends, "fr"));

// function count(arr, name) {
//   return arr.reduce((acc, val) => acc + val[name], 0);
// }
// console.log(count(friends, "fr"));

// const friend = function (arr, name){
//     return arr.reduce((acc, val) => acc + val[name], 0);
// }
// console.log(friend(friends, "fr"))

// const names = friends.reduce((acc, val) => {
//     acc.push(val.name)
//     return acc
// }, [])
// console.log(names)

// const tweets = [
//   { id: "000", likes: 5, tags: ["js", "nodejs"] },
//   { id: "001", likes: 2, tags: ["html", "css"] },
//   { id: "002", likes: 17, tags: ["html", "js", "nodejs"] },
//   { id: "003", likes: 8, tags: ["css", "react"] },
//   { id: "004", likes: 0, tags: ["js", "nodejs", "react"] },
// ];
// const tag = tweets.reduce((alltags, tweet) => {
//   alltags.push(...tweet.tags);
//   return alltags;
// }, []);
// console.log(tag);

// const nums = [2,3,8,1000, 11,5,9,40,7,6]
// console.log(nums.sort((n1,n2)=> n2-n1))

// console.log(friends.sort((acc, val) => acc.fr-val.fr))

// const newFriends = [...friends].sort((a,b) => a.fr-b.fr)
// console.log(newFriends)

// const ukrnames = ["я", "ти", "вася"]
// console.log(ukrnames.sort((a,b) =>a.localeCompare(b,"uk")))

// const users = [
//   { name: "Оля", age: 25 },
//   { name: "Іван", age: 25 },
//   { name: "Марія", age: 20 },
// ];
// users.sort((a, b) => {
//     if(a.age!==b.age){
//         return a.age-b.age
//     }
//     return a.name.localeCompare(b.name, "uk");
// });
// console.log(users)

// const products = [
//   { title: "Телефон", price: 300 },
//   { title: "Ноутбук", price: 1000 },
//   { title: "Навушники", price: 100 },
// ];
// products.sort((a, b) => {
//   if (a.price !== b.price) {
//     return a.price - b.price;
//   }
//   return a.title.localeCompare(b.title, "uk");
// });
// console.log(products)
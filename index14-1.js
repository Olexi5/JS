"use strict";
// const numbers = [1, 2, 3, 4];
// const friends = [
//   { id:"001", name: "Mango", online: false },
//   { id:"002", name: "Kiwi", online: true },
//   { id:"003", name: "Poly", online: false },
//   { id:"004", name: "Ajax", online: false },
// ];
// //imperative code
// for(let i = 0; i < numbers.length; i++) {
//   console.log(numbers[i]);
// }
// //declarative code
// //array.methodName((current value, index, output array) => {action, output})
// numbers.forEach(number => console.log(number));




//METHODS
//array.methodName((current value, index, output array) => {action, output})

// //.forEach - iterates through an array, doesn't return anything, can change sth if needed, can't be used with break and continue
// for (let i = 0; i < numbers.length; i++) {
//   console.log(numbers[i]);
// } - replaces this loop
// numbers.forEach((number, index) => console.log(`${index} - ${number}`));

// //.map - iterates through an array, transforms, doesn't change the input array, returns an array
// let newArr=[]
// for (let i = 0; i < numbers.length; i++) {
//   newArr.push(numbers[i]*2)
// } - replaces this loop
// const newArr = numbers.map((number) => number*2)
// console.log(newArr)

// //.filter - filters and returns an array
// let newArr = []
// for (let i = 0; i < numbers.length; i++) {
//   if(numbers[i]%2===0){
//     newArr.push(numbers[i])
//   }
// } - replaces this loop
// const even = numbers.filter(number => number%2===0)
// console.log(even)

// //.find - finds an element by id
// const friend = friends.find(friend => friend.id === '004')
// console.log(friend)

// //.some - at least one element of an array meets the condition
// console.log(numbers.some(num => num>3))

// //.every - all elemnts of an array must meet the condition
// console.log(numbers.some((num) => num <5));




//EXERCISES

// const names = friends.map((friend) => friend.name)
// console.log(names)

// const isOnline = friends.filter((friend) => friend.online);
// console.log(isOnline);

// const players = [
//   { id: "player-1", name: "Mango", timePlayed: 310, points: 54, online: false },
//   { id: "player-2", name: "Poly", timePlayed: 470, points: 92, online: true },
//   { id: "player-3", name: "Kiwi", timePlayed: 230, points: 48, online: true },
//   { id: "player-4", name: "Ajax", timePlayed: 150, points: 71, online: false },
//   { id: "player-5", name: "Chelsy", timePlayed: 80, points: 48, online: true },
// ];
// const names = players.map(player => player.name)
// console.log(names)

// const points = players.map((player) => ({...players, points: Math.floor(player.points *1.1)}));
// console.log(points)

// const hours = players.map(player => player.id === 'player-3'? {...player, timePlayed: player.timePlayed+100} : player)
// console.log(hours)

// const isOnline = players.filter(player => player.online)
// console.log(isOnline)

// const isOfline = players.filter((player) => !player.online);
// console.log(isOfline);
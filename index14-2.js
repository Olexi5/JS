"use strict";
//EXERCISES
// const players = [
//   { id: "player-1", name: "Mango", timePlayed: 310, points: 54, online: false },
//   { id: "player-2", name: "Poly", timePlayed: 470, points: 92, online: true },
//   { id: "player-3", name: "Kiwi", timePlayed: 230, points: 48, online: true },
//   { id: "player-4", name: "Ajax", timePlayed: 150, points: 71, online: false },
//   { id: "player-5", name: "Chelsy", timePlayed: 80, points: 48, online: true },
// ];

// const top = players.filter((player) => player.timePlayed > 250);
// console.log(top);

// const player = players.find((p) => p.id === "player-5");
// console.log(player);

// const time = players.every((player) => player.timePlayed > 200);
// console.log(time);

// const online = players.every((player) => player.online);
// console.log(online);

// const nums = [1,2,3,4,5,6,7,8,9]
// const even = nums.filter(num => num%2===0)
// console.log(even)

// const people = [
//   { name: "John", age: 32, occupation: "programmer" },
//   { name: "Jane", age: 26, occupation: "teacher" },
//   { name: "Mike", age: 42, occupation: "engineer" },
//   { name: "Emily", age: 17, occupation: "designer" },
// ];
// const adults = (arr) =>{
//     return arr.filter(item => item.age>=18).map(item => item.name)
//     //return arr.map(item => {if(item.age>=18){return item.name}})
// }
// console.log(adults(people))

// const array1 = [1, 2, 3, 44, 4, 5, 6, 6, 7];
// const array2 = [5, 12, 3, 14, 4, 5, 6, 6, 7];
// const arr = array1.concat(array2)
// const filtered = arr.filter((num, index, newArr) => newArr.indexOf(num) === index)
// console.log(filtered)

// const array = [1, 27, 3, 44, 4, 5, 16, 6, 7];
// const filter = (arr, a, b) => arr.filter(item => item>=a && item<=b)
// console.log(filter(array, 5, 20))

// const people = [
//   { name: 'John',  surname: "Doe",  age: 32, occupation: 'programmer' },
//   { name: 'Jane', surname: "Lee",  age: 26, occupation: 'teacher' },
//   { name: 'Mike', surname: "Watson", age: 42, occupation: 'engineer' },
//   { name: 'Emily', surname: "Brad", age: 29, occupation: 'designer' }
// ];
// const newPeople = people.map(person => ({id: Math.floor(Math.random()*10), fullname: `${person.name} ${person.surname}`}))
// console.log(newPeople)

// const array2 = [
//   "apple",
//   "banana",
//   "orange",
//   "banana",
//   "grape",
//   "apple",
//   "kiwi",
// ];
// const letter = (arr) => arr.map(item => item[0]+item[item.length-1])
// console.log(letter(array2))
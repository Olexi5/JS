"use strict";
//NOTES

// const add = (a, b) => a + b; // arrow function with one expression, implicit return
// console.log(add(5, 75));

// const arr = (arr) => { // arrow function with block body, explicit return
//   let sum = 0;
//   for (let item of arr) {
//     sum += item;
//   }
//   return sum;
// };
// console.log(arr([1, 2, 3, 4, 5]));

// const add = (a, b) => a + b; //callback function, passed as an argument to another function
// const fn = (a, f) => a*f //function of higher order, takes a function as an argument
// console.log(fn(5, add(2, 9)))

//EXERCISES

// const sq = (a) => a * a;
// const squareArr = (arr, callback) => {
//   let newArr = [];
//   for (let item of arr) {
//     newArr.push(callback(item));
//   }
//   return newArr
// };
// console.log(squareArr([1, 2, 3, 4, 5], sq));

// const transform = (str) => str.toUpperCase()
// const process = (str, callback) => callback(str)
// const str = prompt("Enter some text")
// console.log(process(str, transform))

// const adding = (str, item) => str+=item
// const format = (str, arr, adding) =>{
//     let newArr = []
//     for (let item of arr){
//         newArr.push(adding(str, item))
//     }
//     return newArr
// }
// const emojis = ["😀", "🚀", "🔥", "🐱", "🌈", "🍕"];
// console.log(format("lalala", emojis, adding))

// console.log('Цього повідомлення не буде в консолі.')
// cos value = 5;

// const arr = [1, 2, 3, 4, 5];
// const mult = (num, item) => num * item;
// function multiplyArray(arr, num, callback) {
//   let newArr = [];
//   for (let item of arr) {
//     newArr.push(callback(num, item))
//   }
//   return newArr
// }
// console.log(multiplyArray(arr, 3, mult))

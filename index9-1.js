"use strict";
//FUNCTIONS

// //function declaration
// function add(a, b) {
//   let sum = a + b;
//   console.log(sum);
// }
// add(5, 37)

// //function expression
// const add1 = function (a, b){
//     let sum1 = a+b
//     return sum1
// }
// console.log(add1(135, 87))

// add(3, 199) //we can call the function before it's declaration
// function add(a, b) {
//   let sum = a + b;
//   console.log(sum);
// }

//EXERCISES

// function message(name, rating, genre = "horror") {
//   return `I am watching ${name}, it is a ${genre} movie and I give it a rating of ${rating}/10.`;
// }
// console.log(message("It", 9));

// function account(amount, balance) {
//   let message = "";
//   if (amount === 0) {
//     message = "The amount you wanna borrow should be bigger than 0";
//     return message
//   }
//   if(amount>balance){
//     message = "You don't have enough money"
//     return message
//   }
//   if (amount<=balance){
//     message = "The payment went through"
//     return message
//   }
// }
// console.log(account(0, 500))

// function changeCase(str) {
//   let newStr = ""
//   for (let char of str) {
//     if (char.toLowerCase() === char) {
//          newStr += char.toUpperCase()
//     }else{
//         newStr += char.toLowerCase()
//     }
//   }
//   return newStr
// }
// console.log(changeCase("qweRTY")); // QWErty
// console.log(changeCase("mAnGo")); // MaNgO
// console.log(changeCase("AjAx")); // aJaX

// const fn1 = function(){
//  let total = 0
//  for (let s  of arguments){
//     total+=s
//  }
//  return total
// }
// console.log(fn1(1,2,3,4,5))

// const fn1 = function () {
//   let arr = Array.from(arguments)
//   return arr
// };
// console.log(fn1(1, 2, 3, 4, 5));


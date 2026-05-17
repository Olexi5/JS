"use strict";
// const fn = (...args) => args
// console.log(fn(1,2,3,4,5))

//EXERCISES

// const myNewArrowFunction = (...args) => console.log(args)
// myNewArrowFunction(1, 2, 3);
// myNewArrowFunction(100, 200, 300, 400, 500);
// myNewArrowFunction("Js", "Python", "Java", "PHP", "C++");

// const hello1 = () => 'hi JavaScript'
// console.log(hello1())

// const mult = (m,n) => {
//     console.log(m*n)
//     console.log(m + n);
//     console.log(m - n);
// }
// mult(5, 8)

// const add = (n) => n + 5;
// const process = (arr, callback) => {
//   let newArr = [];
//   for (let item of arr) {
//     newArr.push(callback(item));
//   }
//   return newArr;
// };
// console.log(process([1, 2, 3, 4, 5], add));

// const mult = (n) => n*2;
// const process = (arr, callback) => {
//   let newArr = [];
//   for (let item of arr) {
//     newArr.push(callback(item));
//   }
//   return newArr;
// };
// console.log(process([1, 2, 3, 4, 5], mult));

// const calc = (a,b,callback) =>callback(a,b)
// console.log(calc(5,6, (a,b)=>a+b))

// const checkAge = (age, cb) => cb(age)
// console.log(checkAge(19, (age) => age>=18? 'you are an adult' : 'you are a child'))

// function repeatMessage(message, times, callback) {
//   for (let i = 0; i < times; i++) {
//     callback(message);
//   }
// }
// repeatMessage("hi", 3, (message) =>console.log(message) )

// const generateArr = (size, cb) => {
//   let newArr = [];
//   for (let i = 0; i < size; i++) {
//     newArr.push(cb(i));
//   }
//   return newArr
// }
// console.log(generateArr(4, (item) => item*3))

// const processNumber = (number, cb1, cb2) => cb2(cb1(number))
// const double = (num) => num * 2;
// const addTen = (num) => num + 10;
// console.log(processNumber(5, double, addTen));


// const countIf = (arr, cb) => {
//     let count =0
//     for (let item of arr){
//         if(cb(item)){
//             count+=1
//         }
//     }
//     return count
// }
// const isPositive = (n) => n > 0 
// console.log(countIf([-3, 4, -1, 7, 2], isPositive));
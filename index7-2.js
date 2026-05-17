"use strict";
//EXERCISES

// const arr1 = [1, 5, '4', 'Hello', {}]
// arr1[5] = 'Hi sis'
// console.log(arr1[2])

// const cart = [54, 28, 105, 70, 92, 17, 120, 12, 25, 90];
// let total = 0;
// // for (let num of cart){
// //     total+=num
// // }
// for (let i =0; i<cart.length; i++){
//     total+=cart[i]
// }
// console.log(total)

// const numbers = [1, 5, 8, 9, 12, 4, 15, 27, 30, 18, 14];
// let total = 0;
// // for (let num of numbers){
// //     if (num%2 === 0){
// //         total+=num
// //     }
// // }
// for(let i = 0; i<numbers.length; i++){
//     if(numbers[i]%2 !== 0){
//         total+=numbers[i]
//     }
// }
// console.log(total)

// const array1 = [5, 10, 15, 20];
// const array2 = [10, 20, 30];
// let sum = 0
// for(let item of array1){
//     sum+=item
// }
// for(let item of array2){
//     sum+=item
// }
// console.log(sum)

// const numbers = [51, 18, 13, 24, 7, 85, 19];
// let min = numbers[0];
// for (let num of numbers) {
//   if (num <= min) {
//     min = num;
//   }
// }
// console.log(min)

// const numbers = [51, 18, 13, 24, 7, 85, 19];
// let a = Number(prompt("Enter a number"));
// let message;
// for (let num of numbers) {
//   if (num === a) {
//     message = 'there is such number'
//     break
//   }
//   message = 'there is no such number'
// }
// console.log(message)

// const numbers = [51, 18, 13, 24, 7, 85, 19];
// const reverse = []
// for (let  i = numbers.length -1; i >=0; i--){
//     reverse.push(numbers[i])
// }
// console.log(reverse)

// const password = '132132'
// let attempt = 3
// let message
// for (let i = 0; i<attempt; i++){
//     const input = prompt("Enter the password")
//     if(input === password){
//         message = 'You may enter'
//         break
//     }
//     message = 'Incorect password. You can`t enter'
// }
// console.log(message)

// const numbers = [5, 7, 5, 3, 7, 5];
// let count = 0
// for(let num of numbers){
//     if (num === 5){
//         count++
//     }
// }
// console.log(count)

// const numbers = [5, 12, 8, -3, 15];
// let message
// let hasNegative = false
// // for (let num of numbers){
// //     if(num < 0){
// //         message = "Є від’ємні числа"
// //         break
// //     }
// //     message = "Всі числа додатні";
// // }
// for (let num of numbers){
//     if (num<0){
//         hasNegative = true
//         break
//     }
// }
// if(hasNegative === true){
//     message = "Є від’ємні числа";
// }else{
//     message = "Всі числа додатні";
// }
// console.log(message)
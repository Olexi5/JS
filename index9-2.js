"use strict";
//EXERCISE

// function isEven(num){
//     let even = true
//     if(num%2 === 0){
//         even = true
//     }else{
//         even = false
//     }
//     return even
// }
// console.log(isEven(4)); // true
// console.log(isEven(3));

// let array = [1, 3, 2, 5, 4];
// const findMaxNumber = function (arr){
// let max = arr[0]
// for (let item of arr){
//     if (item>max){
//         max = item
//     }
// }
// return max
// }
// let max = findMaxNumber(array);
// console.log(max); // 5

// const factorial = function (num){
//     let result = 1
//     for (let i = 1; i<=num; i++){
//         result*=i
//     }
//     return result
// }
// console.log(factorial(3))

// function hello(){
//     return 'привіт JavaScript'
// }
// console.log(hello())

// function hello2 (name){
//     return `привіт ${name}`
// }
// console.log(hello2("Василь"))

// function  m (a, b){
//     return a*b
// }
// console.log(m(5, 78))

// function myAverageScore(arr) {
//   let sum = 0;
//   for (let item of arr) {
//     sum += item;
//   }
//   let average = sum / arr.length;
//   if (average <= 100 && average >= 91) {
//     return "A";
//   }
//   if (average < 91 && average > 81) {
//     return "B";
//   }
//   if (average < 81 && average > 71) {
//     return "C";
//   }
//   if (average < 71) {
//     return "D";
//   }
// }
// console.log(myAverageScore([100, 75, 81, 96]));
// console.log(myAverageScore([45, 63, 85, 70]));
// console.log(myAverageScore([77, 82, 60, 58]));
// console.log(myAverageScore([93, 99, 93, 96]));

// function logItems(arr){
//     for (let i =0; i<arr.length; i++){
//         console.log(`${i} - ${arr[i]}`)
//     }
// }
// logItems(["Mango", "Kiwi", "Poly", "Ajax"]);
// logItems([1, 2, 3, 4, 5]);
// logItems(["клавиатура", "наушники", "часы"]);

// const logins = ['m4ngoDoge', 'k1widab3st', 'poly1scute', 'aj4xth3m4n'];
// const loginToFind = 'aj4xth3m4n';
// function findLogin (arr, toFind){
//     if (arr.includes(toFind)){
//         return "користувача знайдено"
//     }else{
//         return "такого логіна немає"
//     }
// }
// console.log(findLogin(logins, loginToFind))

// function findSmallesNumber(arr) {
//   let min = arr[0];
//   for (let item of arr) {
//     if (item < min) {
//       min = item;
//     }
//   }
//   return min;
// }
// console.log(findSmallesNumber([3, 8, 12, -2, 15])); // -2
// console.log(findSmallesNumber([100, 54, 8, 12, 47])); // 8
// console.log(findSmallesNumber([7, 21, 84, 15, 4])); // 4

// console.log(slugify("Top 10 benefits of React framework")); //top-10-benefits-of-react-framework
// console.log(slugify("Azure Static Web Apps are Awesome"));
// console.log(slugify("Technical writing tips for non-native English speakers"));
// function slugify(str){
//     let arr = str.toLowerCase().split(" ")
//     str = arr.join("-")
//     return str
// }

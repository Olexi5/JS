"use strict";
//NOTES

//integer - whole number
//MATH OPERATORS
// + - plus
// - - minus
// * - multiply
// / - divide
// % - remainder of division
// ** - square number (exponentiation)
//
// let a = 9
// let b = 3
// console.log(a + b) //12
// console.log(a - b) //6
// console.log(a * b) //27
// console.log(a / b) //3
// console.log(a % b) //0
// a = a + 5 // new value = old value + 5
// a+=5 // the same as above but shorter
// a-=5 // a = a - 5
// a*=2 // a = a * 2
// a/=3 // a = a / 3
// a%=4 // a = a % 4
// a**=2 // a = a ** 2
// a-- //decrement by 1
// a++ //increment by 1
// console.log(a)

// //MATH OBJECT
// console.log(Math.ceil(1.2)) //2 - rounds up
// console.log(Math.floor(1.8)) //1 - rounds down
// console.log(Math.round(1.5)) //2 - rounds to nearest number (the same as normal rounding)

// console.log(Math.pow(5, 3)) //125 - 5 to the power of 3 (not used much, prefer ** operator)
// console.log(Math.sqrt(25)) //5 - square root

// console.log(Math.max(1, 5, 3, 9, 2)) //9 - returns the biggest number
// console.log(Math.min(1, 5, 3, 9, 2)) //1 - returns the smallest number

// console.log(Math.random()) //random number between 0 and 1 (not including 1)

// //RANDOM
// console.log(Math.random()*10) //random number between 0 and 9.999...
// console.log(Math.floor(Math.random()*50)) //random integer between 0 and 49
// console.log(Math.floor(Math.random()*10)+1) //random integer between 1 and 10

// let min = 5
// let max = 125
// const randomNumber = Math.floor(Math.random() * (max - min +1)) + min //random integer between min and max (including max)
// console.log(randomNumber);

//OPERATORS Of COMPARISON
// > - greater than
// < - less than
// >= - greater than or equal to
// <= - less than or equal to
// == - equal to (only value)
// === - strict equal to (value and type)
// != - not equal to (only value)
// !== - strict not equal to (value and type)
// console.log(5 > 3) //true
// console.log(3>=3) //true
// console.log(4 == 2) //false
// console.log(0 == false) //true
// console.log(0 === false) //false
// console.log(5 == "5") //true
// console.log(5 === "5") //false
// console.log(5 != "5") //false (they ARE equal)
// console.log(5 !== "5") //true (they are NOT strictly equal)
// console.log(5 !== 5) //false (they ARE strictly equal)
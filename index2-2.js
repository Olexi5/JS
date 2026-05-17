"use strict";
//NOTES

// console.log(Number("fdj17"))//NaN - Not a Number

// console.log(Number.parseInt("17la24la"))//17 - gets the number from the beginning of the string
// console.log(Number.parseFloat("17.11la24la"))//17.11 - gets the float number from the beginning of the string

// console.log(0.1 + 0.2 === 0.3)//false - because of floating point precision issue
// console.log(0.1 + 0.2)//0.30000000000000004
// //1/3 = 0.3333333333333...
// //0.1 = 0.0001100110011001100110011...

// //HOW TO FIX FLOATING POINT PRECISION ISSUES
// const a = (10 + 20)/100
// console.log(a === 0.3) //true

// const b = 0.1 + 0.2
// console.log(Number(b.toFixed(2)) === 0.3) //true




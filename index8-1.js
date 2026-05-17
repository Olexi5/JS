"use strict";
//ARRAY METHODS

// //split - divides the string into an array of substrings based on a specified separator
// let message = "Hello friends";
// console.log(message.split(""))
// console.log(message.split(" "))
// console.log(message.split("e"))

// //join - joins all elements of an array into a string, separated by a specified separator
// const arr1 = ['H', 'e', 'l', 'l', 'o'];
// console.log(arr1.join(""))
// console.log(arr1.join("-"))
// console.log(arr1.join(" "))

// //indexOf - returns the first index at which a given element can be found in the array, or -1 if it is not present
// const arr2 = [1, 2, 3, 4, 5]
// console.log(arr2.indexOf(5))

// //includes - determines whether an array includes a certain value among its entries, returning true or false as appropriate
// const arr3 = [1, 2, 3, 4, 5]
// console.log(arr3.includes(3))

// //push(element) - adds one or more elements to the end of an array

// //pop - removes the last element from an array

// //shift - removes the first element from an array

// //unshift(element) - adds one or more elements to the beginning of an array

// //slice(start, end) - cuts out a section of an array and returns it as a new array, without modifying the original array (start included, end not included)
// const arr4 = [1, 2, 3, 4, 5]
// console.log(arr4.slice(0, 2))
// console.log(arr4.slice(2))
// console.log(arr4.slice(-2))
// console.log(arr4.slice(-3, -1))
// console.log(arr4.slice(0, -2))

// //concat - merges two or more arrays into a new array
// const arr5 = [1, 2, 3]
// const arr6 = [4, 5, 6]
// console.log(arr5.concat(arr6))

//splice - adds, removes, swaps elements in an array, modifies the original array
//splice(start, deleteCount, item1, item2, ...)
//const arr7 = [1, 2, 3, 4, 5];
//Removing elements
// const subArr = arr7.splice(2, 2)
// console.log(subArr)
// console.log(arr7)
//Swapping elements
// arr7.splice(2, 2, 2.5, 3.5, 4.5);
// console.log(arr7)
//Adding elements
// arr7.splice(2, 0, 2.25, 2.5, 2.75)
// console.log(arr7)


//EXERCISES

// const check = ["for", "let", "console.log"]
// const code = "let count = 0let sum = 0for (let i = 0; i < 5; i++) {let grade = Number(prompt('Enter a student's mark'))if (grade<= 12){sum += grade;count++}let average = sum/countconsole.log(`Your average score is ${average}`)if (average>8){console.log('Your are studying good🤞☆')}"
// let result = true
// for (let word of check){
//     if(!code.includes(word)){
//         result = false
//         break
//     }
// }
// console.log(result)

// let title = "Top 10 benefits of React framework";
// title = title.toLowerCase().split(" ").join("-");
// console.log(title)

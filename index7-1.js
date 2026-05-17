"use strict"
//NOTES
// const a = []//empty array
// const students = ["Sasha", "Kolya", "Eldar", "Illya", "Matviy"]
// console.log(students)
// console.log(typeof students)//object
// console.log(students[3])//Illya
// console.log(students.length)//5
// students.length = 10 //we can change the length of the array, but it will be filled with empty items
// console.log(students)//[ 'Sasha', 'Kolya', 'Eldar', 'Illya', 'Matviy', empty * 5]
// students[4] = "Vlad"//we can change the value of the item by its index
// students[11] = "Oleg"//we can add a new item by its index, but it will create empty items in between
// console.log(students)//[ 'Sasha', 'Kolya', 'Eldar', 'Illya', 'Vlad', empty * 6, 'Oleg' ]

// for (let i = 0; i < students.length; i++) {
//     console.log(students[i])
// }

// for (let i = 1; i <= students.length; i++) {
//     console.log(`${i} - ${students[i-1]}`)
// }

// const arr = []
// // arr.push(1) //add an item to the end of the array
// // console.log(arr)//[1]
// for (let i = 0; i <= 10; i++) {
//     arr.push(i)
// }
// console.log(arr)//[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

// // for (let item of array) {
// //   console.log(item);
// // }
// const students1 = ["Sasha", "Kolya", "Eldar", "Illya", "Matviy"];
// let message
// for (let student of students1) {
//     if(student === "Kolya"){
//         message = "We found Kolya!"
//         break
//     }
//     message = 'There is no such student'
// }
// console.log(message)

// const name = "Sasha"
// for (let symbol of name) {
//     console.log(symbol)
// }

// const arr = ["apple", "banana", "orange"]
// for (let item of arr) {
//     if (item === "banana") {
//         continue
//     }
//     console.log(item)
// }

// const numbers = [1, 3, 14, 18, 4, 7, 29, 6, 34];
// const newNum = []
// for (let num of numbers) {
//     if (num<10){
//         newNum.push(num)
//     }
// }
// console.log(newNum)

// let array = [
//     [1, 2, 3, 5, 8, 13],
//     [1,3,7],
//     [2, 4, 6]
// ]
// let sum = 0
// console.log(array[0][3])
// for (let i = 0; i<array.length; i++){
//     console.log(array[i])
//     for (let k =0; k<array[i].length;  k++){
//         console.log(array[i][k])
//         sum +=array[i][k]
//     }
// }
// console.log(sum)
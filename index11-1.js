"use strict";
// const user = {
//     // key : value
//     name: 'Petro',
//     skills: ['html', 'css', 'js'],
//     expirience: 2,
//     isAvailable: true,
//     '_interview': false,
//     age: 30,
// }
// console.log(user.expirience)
// console.log(user['_interview'])

// user.isAvailable = false // change value of key
// user.isStudying = true // if there is no such key it will be created
// delete user.age // delete key from object
// console.log(user)

// const name = 'Redison blue'
// const hotel = {
//     name, //short properties
//     room: 1500
// }
// console.log(hotel)

// const user = {
//   // key : value
//   name: "Petro",
//   skills: ["html", "css", "js"],
//   expirience: 2,
//   isAvailable: true,
//   interview: false,
//   age: 30,
//   getUserInf: function(){ //object method (old way)
//     return `${this.name} has skills ${this.skills} and the experience of ${this.expirience} years ${this.isAvailable? " and is available to work" : " but unfortunatly is working already"}`
//   },
//   getUnexperienceAge(){ //new way
//     return this.age-this.expirience
//   }
// };
// console.log(user.getUserInf())

// user.getSkills = function(){
//     return user.skills
// }
// console.log(user.getSkills)

//EXERCISE

// const car = {
//     brand: 'BMW',
//     model: 'X5',
//     year: 2020,
//     color: 'dark green',
//     getInf(){
//         return `You ordered a ${this.brand} in the ${this.model} model in ${this.color} color and from the year ${this.year}`
//     }
// }

// const person = {
//     name: 'Lily',
//     age: 19,
//     gender: "female",
// }
// person.getInf = function(){
//     return `${this.name} is ${this.gender} and is ${this.age} years old`
// }
// console.log(person.getInf())

// const students = [
//   { name: "Anna", age: 20, gender: "female", grade: 85 },
//   { name: "Ivan", age: 22, gender: "male", grade: 78 },
//   { name: "Oksana", age: 19, gender: "female", grade: 92 },
//   { name: "Petro", age: 21, gender: "male", grade: 88 },
// ];
// function calcAv(students) {
//   let total = 0;
//   for (let item of students) {
//     total += item.grade;
//   }
//   let average = total / students.length;
//   return average;
// }
// console.log(calcAv(students))

// const book = {
//   title: "Six of crows",
//   author: "Li Bardugo",
//   genre: "fantasy",
//   year: 2015,
//   updateProperties(key, value) {
//       this[key] = value;
//   },
// };
// book.updateProperties("year", 2020)
// console.log(book)

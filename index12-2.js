"use strict";
// const user = {
//     name: "",
//     age: 0,
//     email: "",
//     login (callBack){
//         const data = callBack()
//         this.name = data.name
//         this.age = data.age
//         this.email = data.email
//         return `Твоє імя: ${this.name}, Твій вік: ${this.age}, Твоя адресса: ${this.email}`

//     }
// }
// function getUsersData(){
//     const name = prompt("Введи своє імя")
//     const age = prompt("Введи скіки тобі років");
//     const email = prompt("Введи свій емейл");

//     return {name, age, email}
// }
// console.log(user.login(getUsersData))

// const goods = {
//   apples: 6,
//   grapes: 3,
//   bread: 4,
//   cheese: 7,
// };
// function getLength(obj){
//     return Object.keys(obj).length
// }
// console.log(getLength(goods))

// const person = {
//   firstName: "Megan",
//   lastName: "Skiendiel",
//   getFullName(){
//     return this.firstName + ' ' + this.lastName
//   },
//   printName(){
//     alert(this.getFullName())
//   }
// };
// person.printName()

//Створіть об'єкт "product" з властивостями "name", "price" та "quantity". Додайте до об'єкту метод, який буде розраховувати вартість всіх товарів. Результат повинен бути виведений на екран.
// const product = {
//   name: "apple",
//   price: 20,
//   quantity: 17,
//   getFullCost() {
//     return this.price * this.quantity;
//   },
// };
// console.log(product.getFullCost())

// const movies = [
//   {
//     title: "Inception",
//     director: "Christopher Nolan",
//     year: 2010,
//     genre: "sci-fi",
//   },
//   {
//     title: "Titanic",
//     director: "James Cameron",
//     year: 1997,
//     genre: "drama",
//   },
//   {
//     title: "Interstellar",
//     director: "Christopher Nolan",
//     year: 2014,
//     genre: "sci-fi",
//   },
// ];
// function findMovie(arr, genre) {
//   let wantedMovies = [];
//   for (let item of arr) {
//     if (item.genre === genre) {
//       wantedMovies.push(item);
//     }
//   }
//   return wantedMovies
// }
// console.log(findMovie(movies, 'sci-fi'))


"use strict";
//procedural programming - uses functions and variables to operate on data
// const baseSalary = 10000
// const overtime = 20
// const rate = 20
// const totalSalary = (baseSalary, rate, overtime) => baseSalary+rate*overtime
// console.log(totalSalary(baseSalary, rate, overtime))

// //object-oriented programming - uses objects to model real world things and operations
// const employee = {
//     baseSalary: 10000,
//     overtime: 20,
//     rate: 20,
//     getSalary(){
//         return this.baseSalary + this.overtime * this.rate
//     }
// }
// console.log(employee.getSalary())

//Classes
// class Animal{
//     constructor(name, legs){
//         this.name = name
//         this.legs = legs
//     }
//     phrase(){
//         return `Hi I'm ${this.name} and have ${this.legs} legs`
//     }
// }
// const dog = new Animal("Mary", 4)
// const cat = new Animal("Lily", 4);
// console.log(dog.phrase())

// const animal = {
//     eats: 3
// }
// const parrot = Object.create(animal)
// parrot.phrase = "You dumb"
// for(let key in parrot){
//     console.log(key)
// }
// console.log(parrot)
// console.log(animal.isPrototypeOf(parrot))
// console.log(parrot.hasOwnProperty("eats"))
// console.log(parrot.eats)

// class Character{
//     #age
//     static species = "fairy"
//     constructor({name, power, age}){
//         this.name = name
//         this.power = power
//         this.#age = age
//     }
//     get age(){
//         return this.#age
//     }
//     set age(value){
//         if(value<0){
//             console.log("can't be negative")
//             return
//         }
//         this.#age = value
//     }
// }
// const char1 = new Character("Lin", "fire", 17)
// char1.age = 18
// console.log(char1.age)
// console.log(Character.species)

// class Student extends Character{
//     static role = "student"
//     constructor(name, age,power, grade){
//         super(name, age, power)
//         this.grade = grade
//     }
//     study(){
//         return `${this.name} is studying ${this.power} in ${this.grade} grade`
//     }
// }
// const stud1 = new Student("Matt", 14, "wind", 7)

// class Person{
//     constructor(firstName, lastName){
//         this.firstName = firstName
//         this.lastName = lastName
//     }
//     getFullName(){
//         return this.firstName+" "+this.lastName
//     }
// }
// const person1 = new Person("John", "Doe")
// console.log(person1.getFullName())

// class Rectangle {
//   constructor(width, heigth) {
//     this.width = width;
//     this.heigth = heigth;
//   }
//   getArea() {
//     return this.width*this.heigth;
//   }
// }
// const rect1 = new Rectangle(5, 10)
// console.log(rect1.getArea())
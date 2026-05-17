"use strict";
// class Calculator {
//   constructor(a, b) {
//     this.a = a;
//     this.b = b;
//   }
//   add(a,b) {
//     return a + b;
//   }
//   subtract(a,b) {
//     return a - b;
//   }
//   multiply(a,b) {
//     return a * b;
//   }
//   divide(a,b) {
//     if (b === 0) {
//       return "На нуль ділити не можна";
//     }
//     return a / b;
//   }
// }
// const calculator = new Calculator();
// console.log(calculator.add(2, 3)); // 5
// console.log(calculator.subtract(5, 2)); // 3
// console.log(calculator.multiply(2, 4)); // 8
// console.log(calculator.divide(10, 2)); // 5
// console.log(calculator.divide(10, 0)); // На нуль ділити не можна

// class Animal {
//   constructor(name) {
//     this.name = name;
//   }
// }
// class Dog extends Animal {
//   constructor(name, breed) {
//     super(name);
//     this.breed = breed;
//   }
// }
// const myDog = new Dog('Buddy', 'Labrador Retriever');
// console.log(myDog); // { name: 'Buddy', breed: 'Labrador Retriever'

// class Animal {
//   makeSound() {
//     console.log(`I made a sound.`);
//   }
// }
// const lion = new Animal()
// const dog1 = new Dog()
// dog1.makeSound()
// lion.makeSound()
// class Cat extends Animal{
//     makeSound(){
//         console.log("Meow")
//     }
// }
// const animal = new Animal();
// animal.makeSound(); // "The animal makes a sound"
// const cat = new Cat();
// cat.makeSound(); // "Meow"
// class Dog extends Animal {
//   makeSound() {
//     console.log("Gav");
//   }
// }
// const dog = new Dog();
// dog.makeSound(); // "Meow"

// class Product{
//     constructor(name, price, discount){
//         this.name = name
//         this.price = price
//         this.discount = discount
//     }
//     getDiscountPrice(){
//         if(this.discount > 0){
//             return this.price-(this.price*this.discount/100)
//         }
//         return this.price
//     }
// }
// const product1 = new Product('Phone', 500, 10);
// console.log(product1.getDiscountPrice()); // 450

// class Shape {
//   constructor(color) {
//     this.color = color;
//   }
//   draw() {
//     console.log("Drawing a shape");
//   }
// }
// class Circle extends Shape {
//   constructor(color, radius) {
//     super(color);
//     this.radius = radius;
//   }
//   draw() {
//     console.log(`Drawing a circle with radius ${this.radius}`);
//   }
// }
// const myCircle = new Circle("red", 5);
// myCircle.draw(); // Drawing a circle with radius 5
// console.log(myCircle.color); // "red"

// class Person{
//     constructor(name, age){
//         this.name = name
//         this.age = age
//     }
// }
// class Employee extends Person{
//     constructor(name, age, position){
//         super(name, age)
//         this.position = position
//     }
//     getInfo(){
//         return `${this.name} is a ${this.position} and is ${this.age} years old`
//     }
// }
// const john = new Employee("John", 32, "programmer");
// console.log(john.getInfo()); // "John is a programmer and is 32 years old"

class Book {
  constructor(name, author, price) {
    this.name = name;
    this.author = author;
    this.price = price;
  }
}
class Bookstore {
  constructor() {
    this.books = [];
  }
  addBook(book) {
    this.books.push(book);
  }
  removeBook(book){
    this.books = this.books.filter(a => a!==book)
  }
  listBooks(){
    if(this.books.length === 0){
        console.log( "there are no books")
        return
    }
    console.log(this.books)
  }
}
const book1 = new Book('The Catcher in the Rye', 'J.D. Salinger', 10);
const book2 = new Book('To Kill a Mockingbird', 'Harper Lee', 12);
const book3 = new Book('1984', 'George Orwell', 8);
const myBookstore = new Bookstore()
myBookstore.addBook(book1);
myBookstore.addBook(book2);
myBookstore.addBook(book3);

myBookstore.listBooks(); // виведе всі книги у книжковому магазині

myBookstore.removeBook(book2);

myBookstore.listBooks(); // виведе всі книги у книжковому магазині (без book2)
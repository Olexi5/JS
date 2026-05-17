"use strict";
//EXERCISES
// let action
// const a = Number(prompt("Enter a number"))
// const b = Number(prompt("Enter another number"));
// const operator = prompt("Enter an operator")
// if (operator === "+") {
//   action = a + b;
// } else if (operator === "-") {
//   action = a - b;
// } else if (operator === "*") {
//   action = a * b;
// } else if (operator === "/") {
//   action = a / b;
// }else{
//     action = "operator undefined"
// }
// switch (operator) {
//   case "+":
//     action = a + b;
//     break;
//   case "-":
//     action = a - b;
//     break;
//   case "*":
//     action = a * b;
//     break;
//   case "/":
//     action = b !== 0 ? a/b : "You can't divide by zero";
//     break;
//   default:
//     action = "operator undefined";
// }
// console.log(action)

// const meal = prompt("What meal did you have")
// let isAlergic = meal !== "nuts" ? "you are alive" : "congratulations, you are dead"
// console.log(isAlergic)

//NOTES
//block - a piece of code that is enclosed in curly braces {}
// let stairs = "global"; // global variable (accessible everywhere in the code)
// if (true) {
//   const name = "Eldar"; // block-scoped variable (accessible only within this block)
//   console.log(name + " can use the stairs " + stairs);
// }
// if (true) {
//     let isLight = true
//   if (true) {
//     const name = "Matviy";
//     console.log(name + " can use the stairs " + stairs + isLight);
//   }
//   if (true) {
//     const name = "Kolya";
//     console.log(name + " can use the stairs " + stairs + isLight);
//   }
// }
// if (true) {
//   const name = "Tumofiy";
//   console.log(name + " can use the stairs " + stairs);
// }
// if (true) {
//   const name = "Sasha";
//   console.log(name + " can use the stairs " + stairs);
// }

// if(true){
//     var a = 5 // variables with var are accessible outside of the block, but they are not recommended to use because they can lead to bugs
//     let v = 4
// }
// console.log(a)
// console.log(v);

//EXERCISES
// const browser = prompt("What browser are you using?")
// let message
// if (browser == "Edge") {
//   p.textContent = "You've got the Edge!";
// } else if (
//   browser == "Chrome" ||
//   browser == "Firefox" ||
//   browser == "Safari" ||
//   browser == "Opera"
// ) {
//   p.textContent = "Ми підтримуємо і ці браузери";
// } else {
//   p.textContent = "Маємо надію, що ця сторінка виглядає добре!";
// }
// switch (browser) {
//     case "Edge":
//         message = "You've got the Edge!";
//         break;
//     case "Chrome":
//     case "Firefox":
//     case "Safari":
//     case "Opera":
//         message = "Ми підтримуємо і ці браузери";
//         break;
//     default:
//         message = "Маємо надію, що ця сторінка виглядає добре!";
// }
// console.log(message)
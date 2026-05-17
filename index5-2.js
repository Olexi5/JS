"use strict";
//EXERCISES
// const weather = prompt("What is the weather like today? (sunny, rainy, snowy, hurricane)")
// switch (weather) {
//     case "sunny":
//         console.log("It's a great day to go outside!");
//         break;
//     case "rainy":
//         console.log("Don't forget to take an umbrella!");
//         break
//     case "snowy":
//         console.log("Time to build a snowman!");
//         break
//     case "hurricane":
//         console.log("Stay indoors");
//         break
//     default:
//         console.log("Do whatever you want");
// }

// let grade = prompt("Enter your grade (A - F)")
// switch (grade) {
//     case "A":
//     case "B":
//         console.log("You learned the material well");
//         break;
//     case "C":
//     case "D":
//     case "E":
//     case "F":
//         console.log("You need to prepare better")
//         break;
//     default:
//         console.log("Invalid grade")
// }

// const lang = prompt("Enter your language (en, ua, fr)")
// switch (lang) {
//     case "en":
//         console.log("Hello");
//         break;
//     case "ua":
//         console.log("Привіт");
//         break;
//     case "fr":
//         console.log("Bonjour");
//         break;
//     case "de":
//         console.log("Hallo");
//         break;
//     case "es":
//         console.log("Hola");
//         break
//     case "zh":
//         console.log("你好");
//         break;
//     case "jp":
//         console.log("こんにちは");
//         break;
//     default:
//         console.log("Language not supported");
// }

// const num = Math.floor(Math.random() *5)+1
// switch (num) {
//     case 1:
//         console.log("The number is 1")
//         break
//     case 2:
//         console.log("The number is 2")
//         break
//     case 3:
//         console.log("The number is 3")
//         break
//     case 4:
//         console.log("The number is 4")
//         break
//     case 5:
//         console.log("The number is 5")
//         break
// }

// const number = Number(prompt("Enter a number"))
// const message =
//   number >= 66 && number <= 99
//     ? "The number is in the diapason 66-99"
//     : "The number isn't in the diapason 66-99";
// console.log(message)

// const name = prompt("Enter your name");
// const surname = prompt("Enter your surname");
// const message =
//   name.length >= 4 && surname.length >= 6
//     ? name.length + surname.length
//     : "oops what happenned";
// console.log(message);

// const option = Number(
//   prompt(
//     "Which delivery type do you choose ( 1 - самовивіз, 2 - кур'єр, 3 - пошта. )",
//   ),
// );
// let message
// switch (option){
//     case 1:
//         message = 'Ви зможете забрати товар завтра з 12:00 в нашому офісі'
//         break
//     case 2:
//         message = 'Кур"єр доставить замовлення завтра з 9:00 до 18:00'
//         break
//     case 3:
//         message = "Посилка буде відправлена сьогодні";
//         break
//     default:
//         message = 'Вам передзвонит менеджер'
// }
// console.log(message)

// const stars = Number(prompt("Enter the number of stars"))
// let price
// switch (option){
//     case 1:
//         price = "$20"
//         break
//     case 2:
//         price = "$30";
//         break
//     case 3:
//         price = "$50";
//         break
//     case 4:
//         price = "$70";
//         break
//     case 5:
//         price = "$120";
//         break
//     default:
//         price = "invalid stars"
// }
// console.log(price)

// const age = 55
// if (age>=0 && age<= 16){
//     console.log("Ти дитина")
// }else if(age>=17 && age<=60){
//     console.log("Ти дорослий")
// }else if(age>=61 && age<=100){
//     console.log("Ти пенсіонер")
// }else{
//     console.log("Тобі або 100+ або ти ще не народився")
// }
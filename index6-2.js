"use strict";
// for (let i = 9; i >= 0; i--) {
//   console.log(i);
// }

// let a
// do{
//  a = Number(prompt("Enter a number bigger than 100"))
// }while(a<=100)

// let sum = 0;
// const min = Number(prompt("Enter a number"));
// const max = Number(prompt("Enter another number"));
// for (let i = min; i <= max; i++) {
//   if (i % 2 !== 0) {
//     continue;
//   }
//   sum += i;
// }
// console.log(sum);

// let workers = Number(prompt("Enter the number of workers"));
// let salary;
// let sum = 0;
// let i = 1;
// do {
//   salary = Number(prompt("What is the salary of one worker? "));
//   sum += salary;
//   i++
// } while (i <= workers);
// console.log(sum)

// let salary;
// let sum = 0;
// let workers = Number(prompt("Enter a number of employes"));
// let i = 1;
// do {
//   salary = Math.floor(Math.random() * (5000 - 500 + 1)+500);
//   sum += salary;
//   i++;
// } while (i <= workers);
// console.log(sum)

// const ADMIN_PASSWORD = "jqueryismyjam";
// let message;
// let password;
// while(true){
//     password = prompt("enter password")
//     if (password === ADMIN_PASSWORD){
//         message = "Ласкаво просимо!"
//     }else if (password ===null){
//         message = "Скасовано користувачем!"
//     }else{
//         message = "Доступ заборонений, невірний пароль!"
//     }
//     break
// }
// alert(message)

// Китай - 100 кредитів
// Чилі - 250 кредитів
// Австралія - 170 кредитів
// Індія - 80 кредитів
// Ямайка - 120 кредитів
// let country

// let message
// do{
// country = prompt("Enter your country's name")
// if (country === null){
//     alert("Country is null")
//     break
// }
// let newCountry = country.toLowerCase().trim()
// switch(newCountry){
//     case "китай":
//         message = "Вартість доставки 100 кредитів"
//         break
//     case "чилі":
//         message = "Вартість доставки 250 кредитів";
//         break
//     case "австралія":
//         message = "Вартість доставки 170 кредитів";
//         break
//     case 'індія':
//         message = "Вартість доставки 80 кредитів";
//         break
//     case "ямайка":
//         message = "Вартість доставки 120 кредитів";
//         break
//     default:
//         message = "У вашій країні доставка недоступна"
// }
// }while(country=== null)
// console.log(message)

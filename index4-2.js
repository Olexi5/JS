"use strict";
//EXERCISES
// let a = Number(prompt("Enter any number"));
// if (a >= 1) {
//   console.log("Значення більше нуля");
// } else if (a <= -1) {
//   console.log("Значення менше нуля");
// } else {
//   console.log("Значення дорівнює нулю");
// }

// const x1 = 10;
// const x2 = 30;
// const number = 45;
// if (number >= x1 && number<=x2){
//     console.log(`The number is between ${x1} and ${x2}`);
// }else {
//     console.log(`The number is not between ${x1} and ${x2}`)
// }

// const isOnline = confirm("Is he online?");
// const isFriend = confirm("Is he your friend?");
// const isDnd = confirm("Is his phone on Do not disturb");
// if (isOnline && isFriend && !isDnd) {
//   alert("You can talk with him");
// } else {
//   alert("You are not able to talk with him");
// }

// const type = prompt("What type of subscription do you choose? (free/pro/vip)")
// if(type === "pro" || type === "vip"){
//     alert("You have access to the content")
// }else if(type === "free"){
//     alert("You don't have access to the content");
// }else{
//     alert("Enter a valid subscription type")
// }

// let balance = Number(prompt("Enter your balance"))
// const payment = Number(prompt("How much money did you spend?"))
// alert(`Загальна вартість замовлення ${payment} кредитів. Перевіряємо кількість
//   доступних коштів на рахунку`)
// if(payment<=balance){
//     balance-=payment
//     alert(`На рахунку залишилося ${balance} кредитів`);
// }else{
//     alert("На рахунку недостатньо коштів для проведення операції!");
// }
// alert("Дякую! Оперція завершена")

// const totalSpent = Number(
//   prompt("Enter how much money did you spend in this store"),
// );
// let payment = Number(prompt("Enter how much you are spending right now"));
// let discount;
// if (totalSpent >= 100 && totalSpent < 1000) {
//   alert("бронзовий партнер, знижка 2%");
//   discount = 0.02;
// }else if(totalSpent>=1000 && totalSpent<5000){
//     alert("срібний партнер, знижка 5%");
//     discount = 0.05
// }else if(totalSpent>=5000){
//     alert("золотий партнер, знижка 10%");
//     discount = 0.1
// }else{
//     alert("не партнер, знижка 0%");
//     discount = 0
// }
// payment -= payment*discount
// alert(`Оформляемо замовлення на суму ${payment} зі знижкою ${discount*100}%`);

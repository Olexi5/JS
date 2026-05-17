"use module";
//NOTES

// while (condition is true){
//     block of code
// }
//while - until (prerequisite cycle) - цикл з передумовою
// let hour =0
// while (hour<=23){
//     hour++
//     console.log(`${hour} годин`)
// }

// do{
//   block of code
// }while (condition is true)
// do while - postcondition cycle - цикл з постумовою
// let password = ""
// do{
//     password = prompt("Enter password")
// }while (password.length<=8)
// console.log(password)

//for(let counter(лічильник) = 0; condition is true; step of the cycle){
//  block of code
//}
// let max =10
// for(let i =0; i<max; i++){
//     console.log(i)
// }

//EXERCISES

// let sum = 0
// for (let i =0; i<10; i++){
//     sum+=i
// }
// console.log(sum)

// for (let i = 1; i<=10; i++){
//    console.log(`3 * ${i} = ${i*3}`)
// }

// for (let i = 0; i <= 10; i += 2) {
//   console.log(i);
// }

// for (let i = 1; i<=100; i+=2){
//     console.log(i)
// }

// for (let i = 0; i<=10; i++){
//     if (i%2 === 0){
//         continue //skips certain iterations but the cycle goes on
//     }
//     console.log(i)
// }

// for (let i = 0; i <= 10; i++) {
//   if (i === 3) {
//     break; //if the condition is true break stops the cycle
//   }
//   console.log(i);
// }

// for (let i = 0; i<=18; i++){
//     console.log(i)
// }

// let num = 0
// while(num<5){
//     num++
//     console.log(`Число ${num}`)
// }

// let count = 0
// let sum = 0;
// for (let i = 0; i < 5; i++) {
//   let grade = Number(prompt("Enter a student's mark"));
//   if (grade<= 12){
//   sum += grade;
//   count++
//   }
// }
// let average = sum/count
// console.log(`Your average score is ${average}`)
// if (average>8){
//     console.log("Your are studying good🤞☆")
// }



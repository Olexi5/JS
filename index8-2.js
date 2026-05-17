"use strict";
//EXERCISES

// const array1 = [5, 10, 15, 20];
// const array2 = [10, 20, 30];
// const arr = array1.concat(array2)
// let sum = 0
// for (let item of arr){
//     sum+=item
// }
// console.log(sum)

// const message = 'Welcome to Ukraine'
// const arr = message.split("");
// console.log(arr)
// for (let item of arr){
//     console.log(item)
// }
// console.log(arr.indexOf("l"))

// const players = ["Sasha", "Kolya", "Eldar", "Illya", "Matviy"];
// for(let i = 0; i<players.length; i++){
//     console.log(`${players[i]} - ${i+1}`)
// }

// const styles = ["jazz", "blues"]
// styles.push("classic")
// styles.shift()
// styles.unshift("rapp", "raggie")
// console.log(styles)

// const js = 'JavaScript'
// const arr = js.split("")
// let newJs = ""
// for (let item of arr){
//     if(item.toLowerCase() === item){
//         newJs+=item.toUpperCase()
//     }else{
//         newJs+=item.toLowerCase()
//     }
// }
// console.log(newJs)

// let info;
// let arr = [];
// let sum = 0;
// while (true) {
//   info = prompt("enter info about you");
//   if (info === "" || info === null) {
//     break;
//   }
//   arr.push(Number(info));
//   sum += Number(info);
// }
// console.log(arr);
// console.log(sum)

// const nums = [4, 1, 10, 2, 3, 2222];
// nums.sort()
// console.log(nums)

// const nums = [4, 1, 10, 2, 3];
// for (let i =0; i<nums.length-1; i++){
//     for (let k = 0; k < nums.length-1-i  ; k++) {
//         if(nums[k]>nums[k+1]){
//             let la = nums[k]
//             nums[k] = nums[k + 1];
//             nums[k + 1] = la
//         }
//         console.log(nums)
//     }
// }
// console.log(nums)
// DATE -->
// const currentDate = new Date();

// console.log(currentDate.toString())
// console.log(currentDate.toDateString())
// console.log(currentDate.toLocaleString())
// console.log(currentDate.toLocaleDateString())
// console.log(currentDate.getDate());
// console.log(currentDate.getMonth());
// console.log(currentDate.getFullYear());

// Array -->

// let arr = [1,2,3,4,5,6,7,8,9];

// console.log(arr);
// arr.push(10);
// console.log(arr)
// arr.pop();
// console.log(arr)
// arr.unshift(0);
// console.log(arr)
// arr.shift();
// console.log(arr)

// const sliceArr = arr.slice(2,5);
// console.log(arr)
// console.log(sliceArr)
// const spliceArr = arr.splice(2,5,222);
// console.log(spliceArr)
// console.log(arr)

// const obj = {
//     name : "Shrey",
//     university: "MU",
//     year : 2025,
//     age : 25,
// }
// const location = {
//         city : "Jaipur",
//         state : "RJ"
//     }
// obj.year = 2000;
// console.log(obj.year)
// Object.freeze(obj)
// obj.year = 2015;
// console.log(obj.year)
// Object.assign(obj, location);
// console.log(obj)
// console.log(location)
// console.log({...obj, ...location})
// console.log(Object.keys(obj))
// console.log(Object.values(obj))
// console.log(Object.entries(obj))
// console.log(obj.hasOwnProperty("year"))
// object destructuring ->
// const {name, university: univ} = obj;
// console.log(univ);

// Conditional
// if || else-if || switch || ternary

// let value = 7;
// if(vale % 2 == 0){
//     console.log("Value is even")
// } else {
//     console.log("Value is odd")
// }

// if(age < 18){
//     console.log("Not elegible for driving license")
// } else if(age >= 18 && age < 60){
//     console.log("Elegible for driving licence")
// } else {
//     console.log("Aaram karo kaka")
// }
// let day = 0;

// switch(day){
//     case 1 : {
//         console.log("Monday");
//         break;
//     }
//     case 2: {
//         console.log("Tuesday");
//         break;
//     }
//     default : {
//         console.log("Not a day");
//         break;
//     }
// }
// let num = 6;

// (condition) ? true : false
// num == 5 ? console.log("Number is five") : console.log("Number is not five");


// Question --> 
// Take amount input. Conditions:
// - Amount must be multiple of 100
// - Minimum balance should be Rs. 1000
// - If valid, subtract from balance and show new balance
// - Else, print appropriate message

// let availableBalance = 100000;
// let withdrawlAmount = 2300;

// if(withdrawlAmount % 100 == 0 && withdrawlAmount > 1000){
//     console.log("Withdrawl successfull");
//     console.log(`Available balance = ${availableBalance - withdrawlAmount}`)
// } else {
//     console.log("Not a valid withdrawl amount")
// }


// Take three side lengths of a triangle.
// Check and print:
// - "Equilateral" if all sides equal
// - "Isosceles" if two sides equal
// - "Scalene" if all different
// Also, check if valid triangle: (sum of any two sides > third)



// function add (a,b = 5){
//     console.log(a + b)
// }
// const add = function(a,b){
//     console.log(a + b);
// }

// const add = (a,b) => {return a + b};

// console.log(add(2,4));



// VAR
// console.log(a) // Hoisting
// var a = 5
// var a = "Shrey" // redecralatation possible
// a = "Rohit" // reinitialization possible
// console.log(a)

// LET
// console.log(c) //c is not defined
// console.log(a) //Cannot access 'a' before initialization
// let a = 5;
// let a = 6; redecralatation not possible
// a = 6; // reinitialization possible
// console.log(a)

// DATATYPES
// Primitive
// number
let a = 5;
// string
// let str = "Shrey"
let str1 = 'Shrey'
let str2 = `Vamsi`
// bigInt
let bitIntValue = 12345678765432345678765432345678987654323456789876543234567n;
// console.log(typeof bitIntValue)
// boolean
let bool1 = true
let bool2 = false
// null
let nullValue = null;
// undefined
let undValue = undefined
let undValue1;
// symbol
// console.log(a)
// console.log(typeof a)
// console.log(str)
// console.log(typeof str)
// console.log(bitIntValue)
// console.log(typeof bitIntValue)
// console.log(bool1)
// console.log(typeof bool1)
// console.log(nullValue)
// console.log(typeof nullValue)
// console.log(undValue)
// console.log(typeof undValue)
// console.log(null <= 0);

let num1 = 5;
let num2 = num1;
num2 = 6;
// console.log(num1)
// console.log(num2)


// Non - Primitive
// array
// let arr = [1,"Shrey",true,null,[undefined]]
// console.log(arr)

// obj
let obj1 = {
    name: "Shrey",
    "full year" : 2025
}
let obj2 = obj1;
obj2.name = "Rohit"
obj2= {
    name : "Bansi",
    year: 2000
}
// console.log(obj1)
// console.log(obj2)
// console.log(obj1.name)
// console.log(obj1["year"])

// console.log(2 + 2) //4
// console.log(2 - 2) //0
// console.log(5 / 2) //2.5 || 2
// console.log(5 % 2) //1
// console.log(5 ** 2) //25

// console.log(2 === "2")
// console.log(1 + +"2" + "2")
// let str = "My name is Shrey Khandelwal";
// console.log(str.split(" ").reverse().join(" "))
// console.log(str)
// console.log(str.split(""))
// console.log(str.split("").reverse())
// console.log(str.split("").reverse().join(""))
// console.log(str.length)
// console.log(str.charAt(15))
// console.log(str.concat(" Random String"))
// console.log(str.endsWith("y"))
// console.log(str.includes("b"))
// console.log(str.indexOf("Khan"))
// console.log(str.replace("l","a"))
// console.log(str.replaceAll("l","a"))
// console.log(str.slice(2,8))
// console.log(str.split(" ").join("_"))
// console.log(str.trimEnd())

// My name is Shrey Khandelwal

// lawlednahK yerhS si eman yM
// Khandelwal Shrey is name My
// let num = 1234.56789;
// num.toFixed
// console.log(num.toFixed(1))
// num.toPrecision
// console.log(num.toString().length)
// num.toString()
// console.log(Math.floor(123.999999))
// console.log(Math.ceil(123.999999))
// console.log(Math.ceil(123.000001))
// console.log(Math.round(123.999999))
// console.log(Math.round(123.5))
// console.log(Math.round(123.000001))
// console.log(Math.floor(Math.random() * 10) + 1)
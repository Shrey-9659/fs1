
// setTimeout(() => {
//     console.log("This is inside 2000 set timeout")
// }, 2000);
// let secondTimeout = setTimeout(() => {
//     console.log("This is inside 3000 set timeout")
// }, 3000);
// setTimeout(() => {
//     console.log("This is inside 4000 set timeout")
// }, 4000);

// clearTimeout(secondTimeout)

let timer = setInterval(() => {
    console.log("first")
}, 1000)
//  after 5 seconds stop this
setTimeout(() => {
    clearInterval(timer)
},2000)
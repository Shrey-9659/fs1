// for...of
// for...in
// forEach
// map
// filter
// reduce

// for(let i = 0; i<arr.length; i++){
    //     console.log(i)
    // }
    
    // for(values of arr){
        //     console.log(values)
        // }
        // let obj = {
            //   name: "Shrey",
            //   univ: "MU",
            //   year: 2025,
            //   number: 9660023360,
            // };
            
            // for (keys in obj) {
                //   console.log(obj[keys]);
                // }
                
                // const newArr = arr.forEach(function(i){
                    //     return i;
                    // }).forEach((i) => {
                        //     console.log(i)
                        // })
                        // console.log(newArr)
                        
                        
                        
let arr = [1, 2, 3, 4, 5];

const reducedValue = arr.reduce((acc, curr) => {
    return acc + curr
}, 0);
// console.log(reducedValue)

// let mappedArray = arr.map((i) => {
//     return i + i;
// }).filter((i) => {
//     return i>7;
// })




// console.log(mappedArray)

// console.log(mappedArray)


// map ->
// iterates through an array
// it returns a new array, after apply the conditions
// chainging is possible

// forEach ->
// iterates through an array
// it doesn't returns a new array, after apply the conditions
// chaining not possible

// create a random array - [1,2,3,4,5,67,8]
// multiple 3 in every element of that array
// if the number is odd, pop that element
// --> find the multiplication of that new array

// let randomArray = [1,2,3,4];
// const multipliedValue = randomArray
// .map(i => i * 3) //[3,6,9,12]
// .filter(i => i%2 == 0) //[6,12]
// .reduce((acc, curr) => acc * curr, 1) //72

// console.log(multipliedValue)





// --> find the average of that new array

// let text = document.getElementsByTagName("div")[1]
// let text = document.getElementsByClassName("text")
// let text = document.querySelector(".text")
// let text = document.querySelectorAll(".text")



let text = document.getElementById("text")
let btn = document.getElementById("btn")
let reset = document.getElementById("reset")
let changeText;
btn.addEventListener("click", () => {
    changeText = setTimeout(() => {
        text.innerText = "Text is changed"
    }, 2000)
})

reset.addEventListener("click", () => {
    clearTimeout(changeText)
})



// start -> 0 1 2 3 4
// stop 
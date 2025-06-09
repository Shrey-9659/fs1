let container = document.getElementById("container")
let button = document.getElementById("btn")
let toggle = 0;


button.addEventListener("click", () => {
    if(!toggle){
        container.style.backgroundColor = "black"
        toggle = !toggle
    }else{
        container.style.backgroundColor = "white"
        toggle = !toggle
    }
})
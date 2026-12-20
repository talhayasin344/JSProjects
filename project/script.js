const container = document.querySelector("div")
const para = document.querySelector("p")
const button = document.querySelector("button")

let expanded = false
button.addEventListener("click", () => {
    if (!expanded){
        para.style.overflow = "visible";
        para.style.height = "auto"
        button.textContent = "Show less"
        expanded = true
    } else {
        para.style.overflow = "hidden";
        para.style.height = "100px"
        button.textContent = "Read More"
        expanded =  false
    }
});
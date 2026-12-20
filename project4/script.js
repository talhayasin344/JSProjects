const h1 = document.querySelector("h1")
const slider = document.querySelector('input[type="range"]')

let prevValue = Number(slider.value)
slider.addEventListener("input", () => {
    const currentValue = Number(slider.value)
    let getCurrentSize = parseFloat(window.getComputedStyle(h1).fontSize)
    if (prevValue < currentValue){
        h1.style.fontSize = (getCurrentSize + 2) + "px"
    } else if (prevValue > currentValue) {
        if (getCurrentSize >= 10){
            h1.style.fontSize = (getCurrentSize - 2) + "px"
        }
    }
    prevValue = currentValue
})


const button = document.querySelectorAll("button")
const container = document.querySelector("body")

button.forEach((btn) => {
    btn.addEventListener("click", () => {
        container.style.backgroundColor = btn.dataset.color;
    })
});
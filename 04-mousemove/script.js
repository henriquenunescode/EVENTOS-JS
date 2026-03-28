const square = document.getElementById("square")
const posX = document.getElementById("pos-x")
const posY = document.getElementById("pos-y")

let isDragging = false;

square.addEventListener("mousedown", () => {
    isDragging = true;
})

document.addEventListener("mouseup", () => {
    isDragging = false;
})

document.addEventListener("mousemove", (event) => {
    if (isDragging) {
        let x = event.clientX
        let y = event.clientY

        //o programa pode funcionar sem essas duas linhas abaixo
        posX.textContent = x
        posY.textContent = y

        square.style.left = x + "px";
        square.style.top = y + "px";
    }
})


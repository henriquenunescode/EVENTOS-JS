const pizzas = document.getElementById("pizzas");

pizzas.style.listStyle = "none";
pizzas.style.lineHeight = "30px";
pizzas.style.fontSize = "20px";
pizzas.style.cursor = "pointer";
pizzas.style.userSelect = "none";

pizzas.addEventListener("dblclick", (event) => {

    if (event.target.tagName === "LI") {

        let item = event.target;

        if (item.style.color === "green") {

            item.style.color = "black";

            alert("Você removeu o sabor " + item.textContent + "!");

        } else {

            item.style.color = "green";

            alert("Você selecionou o sabor " + item.textContent + "!");

        }

    }

});
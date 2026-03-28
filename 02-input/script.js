const inputCelsius = document.querySelector('input#celsius')
const inputFahrenheit = document.querySelector('input#fahrenheit')

inputCelsius.addEventListener('input', () => {
    let celsius = parseFloat(inputCelsius.value);
    let conversaoF = celsius * 9 / 5 + 32;
    inputFahrenheit.value = conversaoF;
})

inputFahrenheit.addEventListener("input", () => {
    let fahrenheit = parseFloat(inputFahrenheit.value);
    let conversaoC = (fahrenheit - 32) * 5 / 9;
    inputCelsius.value = conversaoC;
})

/* inputCelsius.addEventListener('change', () => {
    let celsius = parseFloat(inputCelsius.value);
    let conversaoF = celsius * 9 / 5 + 32;
    inputFahrenheit.value = conversaoF;
})

inputFahrenheit.addEventListener("change", () => {
    let fahrenheit = parseFloat(inputFahrenheit.value);
    let conversaoC = (fahrenheit - 32) * 5 / 9;
    inputCelsius.value = conversaoC;
}) */

/* input "dispara" toda vez que o valor do campo muda, já o 
change dispara apenas quando o usuário termina a edição e o 
campo perde o foco (clica na tela fora do campo, começa a digitar
o próximo input...) */
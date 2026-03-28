const inputName = document.querySelector('input#name');
const inputAge = document.querySelector('input#age');
const buttonSend = document.querySelector('#send');
const pResultado = document.querySelector('p#result');

buttonSend.addEventListener('click', () => {
    let name = inputName.value;
    let age = Number(inputAge.value);

    if (name == '' || age == '') {
        alert("Por favor, preencha os campos corretamente!");
        return;

    }

    pResultado.innerHTML = 'Olá, ' + name + '! Você tem ' + age + ' anos.';
    inputName.value = '';
    inputAge.value = '';

    inputName.focus(); //o focus so é necessario após a limpeza dos campos
})
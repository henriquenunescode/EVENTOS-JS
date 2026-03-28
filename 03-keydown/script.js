// as variáveis posX e posY armazenam a posição atual da nave
// - posX representa a posição horizontal (esquerda-direita) 
// - posY representa a posição vertical (cima-baixo)
// a nave começa no centro da janela do navegador
let posX = window.innerWidth / 2;
let posY = window.innerHeight / 2;

// seleciona a imagem da nave e define sua posição inicial
const spaceship = document.querySelector('#spaceship');
spaceship.style.left = posX + 'px';
spaceship.style.top = posY + 'px';

// define a velocidade de movimento da nave
// quantos pixels a nave deve se mover a cada deslocamento
const speed = 20;

const body = document.querySelector('body');

// escuta quando qualquer tecla é pressionada enquanto a página está ativa
// "keydown" dispara no momento em que a tecla é pressionada
body.addEventListener('keydown', (event) => {

    // event.key retorna a tecla pressionada
    if (event.key.toLowerCase() === "a" || event.key === 'ArrowLeft') {
        posX = posX - speed; // diminui posição horizontal → move para esquerda
        spaceship.style.left = posX + 'px'; // atualiza o CSS (posição real na tela)
    }

    // mover para direita => aumenta posição horizontal
    if (event.key.toLowerCase() === "d" || event.key === 'ArrowRight') {
        posX = posX + speed;
        spaceship.style.left = posX + 'px';
    }

    // mover para cima => diminui posição vertical
    // no CSS, quanto menor o top, mais para cima o elemento fica
    if (event.key.toLowerCase() === "w" || event.key === 'ArrowUp') {
        posY = posY - speed;
        spaceship.style.top = posY + 'px';
    }

    // mover para baixo => aumenta posição vertical
    if (event.key.toLowerCase() === "s" || event.key === 'ArrowDown') {
        posY = posY + speed;
        spaceship.style.top = posY + 'px';
    }

    // aqui redefine as posições para o centro da tela
    if (event.key === "Escape") {
        posX = window.innerWidth / 2;
        posY = window.innerHeight / 2;

        // aplicar novamente no CSS para mover a nave visualmente
        spaceship.style.left = posX + 'px';
        spaceship.style.top = posY + 'px';
    }
})
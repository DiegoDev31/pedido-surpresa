const btnNao = document.getElementById('btnNao');

btnNao.addEventListener('mouseover', fugir);
btnNao.addEventListener('touchstart', fugir);

function fugir() {
    btnNao.style.position = 'fixed';

    const larguraJanela = window.innerWidth;
    const alturaJanela = window.innerHeight;

    const larguraBotao = btnNao.offsetWidth;
    const alturaBotao = btnNao.offsetHeight;

    const randomX = Math.floor(Math.random() * (larguraJanela - larguraBotao));
    const randomY = Math.floor(Math.random() * (alturaJanela - alturaBotao));

    btnNao.style.left = randomX + 'px';
    btnNao.style.top = randomY + 'px';
}

function aceitou() {
    alert("Sabia que você ia aceitar! ❤️");
}

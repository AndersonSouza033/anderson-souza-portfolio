const linksMenu = document.querySelectorAll('.menu a[href^="#"]');
const secoes = document.querySelectorAll('.secao-navegacao');

function atualizarItemAtivo() {
    const alturaCabecalho = document.querySelector('.cabecalho').offsetHeight;
    const pontoDeLeitura = window.scrollY + alturaCabecalho + 80;

    let secaoAtual = 'inicio';

    secoes.forEach((secao) => {
        const topo = secao.offsetTop;
        const fim = topo + secao.offsetHeight;

        if (pontoDeLeitura >= topo && pontoDeLeitura < fim) {
            secaoAtual = secao.id;
        }
    });

    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        secaoAtual = 'contato';
    }

    linksMenu.forEach((link) => {
        const destino = link.getAttribute('href').replace('#', '');
        link.classList.toggle('ativo', destino === secaoAtual);
    });
}

window.addEventListener('scroll', atualizarItemAtivo, { passive: true });
window.addEventListener('resize', atualizarItemAtivo);
window.addEventListener('DOMContentLoaded', atualizarItemAtivo);

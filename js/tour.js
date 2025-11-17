createLyricsBackground();

document.addEventListener('DOMContentLoaded', () => {
    const jornal = document.getElementById('jornal');

    // 1. Abertura Automática (Exemplo Principal)
    // Inicia a animação após um pequeno atraso para dar tempo de renderizar
    setTimeout(() => {
        jornal.classList.add('aberto');
    }, 1000); // 1 segundo de atraso

    /* // 2. Abertura por Clique (Opcional - Descomente para usar)
    // Use esta opção se quiser que o usuário clique no jornal (ou em um botão)
    
    jornal.addEventListener('click', () => {
        jornal.classList.add('aberto');
    });
    */
});
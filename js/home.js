// 🎶 SUAS LETRAS DE MÚSICA AQUI 🎶
const lyricsText = [
    "OH I LIKE MY BOYS PLAYING HARD TO GET",
    "AND I LIKE MY MEN ALL INCOMPETENT",
    "AND I SWEAR THEY CHOSE ME",
    "IM NOT CHOOSING THEM",
    "HEY MEN!",
    "MENCHILD",
    "WHY YOU ALWAYS COME A RUNNING TO ME?"
];

// Seletor corrigido para '.fundo-lyrics'
const container = document.querySelector('.fundo-lyrics');

function createLyricsBackground() {
    const lineHeight = 15; // Espaçamento vertical entre as linhas (em vw)
    let currentY = 0;
    
    lyricsText.forEach((lyric, index) => {
        const fullLine = Array(15).fill(lyric).join(' • ');

        const line = document.createElement('div');
        line.classList.add('lyrics-line');
        line.textContent = fullLine;

        line.style.top = `${currentY}vw`;
        
        // 🚀 AJUSTE DE VELOCIDADE:
        // Novo intervalo de duração: 120s a 180s (2 a 3 minutos)
        const duration = 120 + Math.random() * 60; 
        
        const delay = Math.random() * -duration; 

        line.style.animationDuration = `${duration}s`;
        line.style.animationDelay = `${delay}s`;

        container.appendChild(line);

        currentY += lineHeight;
    });
}

// Execução da função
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
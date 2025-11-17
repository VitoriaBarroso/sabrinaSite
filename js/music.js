
const container = document.getElementById('rain-container');
const numDrops = 150;

// Gera as gotas
for (let i = 0; i < numDrops; i++) {
    const drop = document.createElement('div');
    drop.classList.add('raindrop');

    // --- Atribuições Aleatórias para o Efeito Realista ---

    // 1. Posição Horizontal (de 0% a 100% da largura da tela)
    const posX = Math.random() * 100;
    drop.style.left = posX + 'vw';

    // 2. Tamanho e Opacidade (Simula gotas mais próximas/distantes)
    const size = Math.random() * 1.5 + 0.5; // Tamanho entre 0.5px e 2px
    drop.style.width = size + 'px';
    drop.style.height = size * 40 + 'px'; // Faz a gota ser mais longa que larga
    drop.style.opacity = Math.random() * 0.5 + 0.5; // Opacidade entre 0.5 e 1.0

    // 3. Velocidade/Duração da Animação (Gotas maiores caem mais rápido)
    // Duração da queda entre 0.8s e 1.8s
    const duration = Math.random() * 1 + 0.8;
    drop.style.animationDuration = duration + 's';

    // 4. Atraso na Animação (Para que a chuva comece em momentos diferentes, não todas juntas)
    const delay = Math.random() * 1.8;
    drop.style.animationDelay = delay + 's';

    // Adiciona a gota ao contêiner
    container.appendChild(drop);
}

// Certifique-se de que o elemento lightning agora é #lightning
const lightningElement = document.getElementById('lightning');
const bodyElement = document.body;

function triggerLightning() {
    // Adiciona a classe que dispara a animação de 1.5s
    lightningElement.classList.add('lightning-flash');

    // Adiciona o tremor no body (simula o trovão vindo logo após o flash)
    bodyElement.classList.add('shake');

    // Remove o tremor (que dura 0.2s)
    setTimeout(() => {
        bodyElement.classList.remove('shake');
    }, 200); 

    // Remove a classe do flash após a duração total da animação (1.5 segundos)
    setTimeout(() => {
        lightningElement.classList.remove('lightning-flash');
    }, 1500); 
}

function scheduleLightning() {
    // MAIS LENTO: Intervalo aleatório entre 8 e 25 segundos (mais dramático)
    const randomDelay = Math.random() * (25000 - 8000) + 8000; 
    
    setTimeout(() => {
        triggerLightning();
        scheduleLightning(); // Agenda o próximo raio
    }, randomDelay);
}

// Inicia o ciclo de raios
scheduleLightning();
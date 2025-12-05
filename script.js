document.addEventListener('DOMContentLoaded', () => {
    const slide = document.querySelector('.carousel-slide');
    const images = document.querySelectorAll('.carousel-slide img');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const indicatorsContainer = document.querySelector('.carousel-indicators');

    let counter = 0; // Índice da imagem atual
    const imageCount = images.length;
    let slideWidth = images[0].clientWidth; // Largura de uma única imagem

    // --- 1. FUNÇÕES DE NAVEGAÇÃO ---

    // Move o slide para a imagem com o índice 'index'
    function moveSlide(index) {
        // Garante que o índice esteja dentro dos limites
        if (index < 0) {
            counter = imageCount - 1; // Vai para a última imagem se for menor que 0
        } else if (index >= imageCount) {
            counter = 0; // Vai para a primeira imagem se for maior que o limite
        } else {
            counter = index;
        }

        // Calcula o deslocamento e aplica a transformação CSS
        const offset = -counter * slideWidth;
        slide.style.transform = `translateX(${offset}px)`;

        updateIndicators();
    }

    // Botão de Próximo
    nextBtn.addEventListener('click', () => {
        clearInterval(autoSlideInterval); // Para o auto-slide ao interagir
        moveSlide(counter + 1);
        startAutoSlide(); // Reinicia o auto-slide
    });

    // Botão de Anterior
    prevBtn.addEventListener('click', () => {
        clearInterval(autoSlideInterval); // Para o auto-slide ao interagir
        moveSlide(counter - 1);
        startAutoSlide(); // Reinicia o auto-slide
    });

    // --- 2. INDICADORES (Bolinhas) ---

    // Cria as bolinhas (indicadores)
    function createIndicators() {
        for (let i = 0; i < imageCount; i++) {
            const indicator = document.createElement('span');
            indicator.classList.add('indicator');
            indicator.dataset.index = i;
            indicator.addEventListener('click', () => {
                clearInterval(autoSlideInterval);
                moveSlide(i);
                startAutoSlide();
            });
            indicatorsContainer.appendChild(indicator);
        }
    }

    // Atualiza a bolinha ativa
    function updateIndicators() {
        const indicators = document.querySelectorAll('.indicator');
        indicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', index === counter);
        });
    }

    // Inicializa os indicadores
    createIndicators();
    updateIndicators();


    // --- 3. AUTO-SLIDE (Navegação Automática) ---

    let autoSlideInterval;
    const slideDuration = 4000; // Troca a cada 4 segundos

    function startAutoSlide() {
        autoSlideInterval = setInterval(() => {
            moveSlide(counter + 1);
        }, slideDuration);
    }

    // Inicia o auto-slide ao carregar
    startAutoSlide();

    // --- 4. RESPONSIVIDADE (Ajuste de Largura) ---

    // Recalcula a largura do slide em caso de redimensionamento da janela
    window.addEventListener('resize', () => {
        slideWidth = images[0].clientWidth;
        moveSlide(counter); // Reajusta a posição do slide atual
    });

    // Garante que a posição inicial esteja correta
    moveSlide(0);
});
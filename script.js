// Espera o HTML ser todo carregado antes de rodar o script
document.addEventListener('DOMContentLoaded', () => {

    // =======================================================
    // =============== 1. ELEMENTOS DO DOM ==============
    // (Todas as nossas "ferramentas" do HTML)
    // =======================================================
    const screens = document.querySelectorAll('.screen');
    
    // Tela: Bem-Vindo
    const welcomeStartBtn = document.getElementById('welcome-start-btn');
    
    // Tela: Configuração
    const setupContinueBtn = document.getElementById('setup-continue-btn');
    
    // Tela: Dificuldade
    const difficultyBtns = document.querySelectorAll('.difficulty-btn');
    
    // Tela: Cenários
    const scenarioCards = document.querySelectorAll('.scenario-card');
    const prevScenarioBtn = document.getElementById('prev-scenario-btn');
    const nextScenarioBtn = document.getElementById('next-scenario-btn');
    
    // Tela: Jogo (Geral)
    const gameScreen = document.getElementById('game-screen');
    
    // Tela: Jogo (Camadas)
    const dialogueLayer = document.getElementById('dialogue-layer');
    const questionLayer = document.getElementById('question-layer');

    // Tela: Jogo (Barra de Status)
    const gameLives = document.getElementById('game-lives');
    const gameInventoryBtn = document.getElementById('game-inventory-btn');
    const gameWallet = document.getElementById('game-wallet');
    
    // Tela: Jogo (Modo Diálogo)
    const playerSpeechText = document.getElementById('player-speech-text');
    const npcSpeechText = document.getElementById('npc-speech-text');
    
    // Tela: Jogo (Modo Pergunta)
    const questionText = document.getElementById('question-text');
    const symbolOptionsGrid = document.getElementById('symbol-options-grid');
    const emotionBarFill = document.getElementById('emotion-bar-fill');
    const symbolBtns = document.querySelectorAll('.symbol-btn');

    // Tela: Loja
    const closeShopBtn = document.getElementById('close-shop-btn');
    const buyBtns = document.querySelectorAll('.buy-btn');
    
    // Tela: Anúncio
    const adScreen = document.getElementById('ad-screen');
    const watchAdBtn = document.getElementById('watch-ad-btn');

    // =======================================================
    // =============== 2. ESTADO DO JOGO E DADOS ==============
    // (O "cérebro" e a "memória" do jogo)
    // =======================================================

    // --- Sons (Placeholders) ---
    const clickSound = new Audio(); // new Audio("./sons/click.wav");
    const correctSound = new Audio();
    const errorSound = new Audio();
    let backgroundMusic = new Audio();

    // --- Estado do Jogo (Memória) ---
    let gameState = {
        name: '',
        gender: '',
        difficulty: 'impossivel',
        lives: 5,
        happiness: 100,
        money: 50,
        currentScenario: null,
        currentEventIndex: 0,
        timer: null,
        timeLimit: 15,
        inventory: {
            manual: false,
            gps: false
        }
    };

    // --- Dados do Jogo (O Cérebro) ---
    const gameData = {
        "casa": {
            // VOCÊ JÁ ATUALIZOU A IMAGEM! PERFEITO!
            backgroundImage: "url('https://uploads.onecompiler.io/43rztn6g5/44249m6ez/Um%20grande%20sacrif%C3%ADcio.jpg')",
            events: [
                { type: "dialogue", speaker: "npc", text: "Ufa... que bom chegar em casa. Foi um longo dia." },
                { type: "dialogue", speaker: "player", text: "Verdade. Pelo menos agora podemos relaxar." },
                { type: "dialogue", speaker: "npc", text: "Hum... sobre relaxar... Você notou alguma coisa diferente em mim hoje?" },
                {
                    type: "question",
                    text: "Meu Deus. Ela mudou algo. O que foi?!",
                    options: [
                        "Você cortou o cabelo!",
                        "Essa roupa é nova?",
                        "Suas unhas! Estão lindas!",
                        "Seu sorriso... está mais brilhante?"
                    ],
                    correctAnswer: 2, // A opção 3 (índice 2) é a correta
                    feedback: {
                        correct: "Isso! Você notou! Pintei de manhã!",
                        wrong: "Não... não foi isso. Deixa pra lá."
                    },
                    emotionEffect: { correct: 20, wrong: -30 }
                },
                { type: "dialogue", speaker: "npc", text: "..." }
            ]
        },
        "cinema": {
             backgroundImage: "url('https://exemplo.com/fundo-cinema.png')",
             events: [
                 { type: "dialogue", speaker: "npc", text: "Este cenário (Cinema) ainda está em construção!" }
             ]
        }
        // Adicione outros cenários aqui...
    };

    // =======================================================
    // =============== 3. FUNÇÕES (AS "RECEITAS") ============
    // (O que o jogo SABE fazer)
    // =======================================================

    /**
     * Mostra uma tela específica e esconde as outras.
     */
    function showScreen(screenId) {
        // clickSound.play();
        screens.forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(screenId).classList.add('active');
    }

    /**
     * Inicia o jogo para um cenário específico.
     */
    function startGame(scenarioName) {
        gameState.currentScenario = scenarioName;
        gameState.currentEventIndex = 0;
        
        const scenarioData = gameData[scenarioName];
        gameScreen.style.backgroundImage = scenarioData.backgroundImage;
        
        updateUI();
        showScreen('game-screen');
        loadNextEvent();
    }

    /**
     * Função MESTRA: Lê o gameData e decide se mostra diálogo ou pergunta.
     */
    function loadNextEvent() {
        console.log("Carregando próximo evento...");
        // (Nossa próxima aula!)
    }

    /**
     * Mostra o "Modo Diálogo".
     */
    function showDialogue(eventData) {
        console.log("Mostrando diálogo:", eventData.text);
        // (Nossa próxima aula!)
    }

    /**
     * Mostra o "Modo Pergunta".
     */
    function showQuestion(eventData) {
        console.log("Mostrando pergunta:", eventData.text);
        // (Nossa próxima aula!)
    }

    /**
     * Alterna a visibilidade das camadas do jogo.
     */
    function switchGameLayer(layerId) {
        console.log("Trocando para a camada:", layerId);
        // (Nossa próxima aula!)
    }

    /**
     * Chamada quando o jogador responde a uma pergunta.
     */
    function handleAnswer(choiceIndex) {
        console.log("Jogador escolheu a opção:", choiceIndex);
        // (Nossa próxima aula!)
    }

    /**
     * Atualiza todos os visuais da tela (vidas, dinheiro, barra de emoção).
     */
    function updateUI() {
        console.log("Atualizando a UI...");
        // (Nossa próxima aula!)
    }

    /**
     * Chamada quando as vidas chegam a zero.
     */
    function gameOver() {
        console.log("Fim de Jogo!");
        setTimeout(() => {
            showScreen('ad-screen');
        }, 1000);
    }

    /**
     * Lógica para a tela de dificuldade. (COM A NOVA LÓGICA)
     */
    function handleDifficulty(difficulty) {
        // 1. Lógica para o modo FÁCIL
        if (difficulty === 'facil') {
            alert('Acredita em papai Noel? Então não acredite que existe modo fácil, escolha outro!');
            return; // Fica na tela
        }
        
        // 2. Lógica para o modo IMPOSSÍVEL
        if (difficulty === 'impossivel') {
            alert('Você está tentando evitar, mas o único modo possível é o impossível');
            return; // Fica na tela
        }

        // 3. Lógica para o modo DIFÍCIL (O único que funciona)
        if (difficulty === 'dificil') {
            gameState.difficulty = difficulty;
            alert('Boa sorte'); 
            showScreen('scenario-screen'); // Avança
        }
    }

    // =======================================================
    // ======== 4. "OUVINTES" DE EVENTOS (AS "AÇÕES") ========
    // (A cola que liga os botões às funções)
    // =======================================================

    // Lógica da Tela de Bem-Vindo (COM CORREÇÃO INSTANTÂNEA)
    welcomeStartBtn.addEventListener('click', () => {
        showScreen('setup-screen');
    });

    // Lógica da Tela de Configuração
    setupContinueBtn.addEventListener('click', () => {
        const playerName = document.getElementById('player-name').value;
        if (playerName.trim() === '') {
            alert('Por favor, digite seu nome!');
            return;
        }
        gameState.name = playerName;
        gameState.gender = document.getElementById('player-gender').value;
        showScreen('difficulty-screen');
    });

    // Lógica da Tela de Dificuldade
    difficultyBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // 'currentTarget' pega o botão, mesmo que o clique seja na imagem
            handleDifficulty(e.currentTarget.dataset.difficulty);
        });
    });

    // Lógica da Tela de Cenários
    scenarioCards.forEach(card => {
        card.addEventListener('click', (e) => { 
            const scenarioName = e.currentTarget.dataset.scenario;
            
            if (!gameData[scenarioName] || !gameData[scenarioName].events) {
                alert('Este cenário ainda está em desenvolvimento.');
                return;
            }
            
            startGame(scenarioName); 
        });
    });

    // Lógica da Tela da Loja
    closeShopBtn.addEventListener('click', () => showScreen('game-screen'));
    buyBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // ... lógica de compra
        });
    });

    // Lógica da Tela de Anúncio
    watchAdBtn.addEventListener('click', () => {
        // ... lógica do anúncio simulado
    });

    // =======================================================
    // ================= 5. INICIALIZAÇÃO ====================
    // =======================================================
    
    // Inicia o jogo na tela de boas-vindas
    showScreen('welcome-screen');

}); // Fim do 'DOMContentLoaded'

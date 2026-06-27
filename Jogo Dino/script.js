// Seleciona o elemento do HTML que representa o Dino.
// Esse elemento será movimentado para cima e para baixo durante o pulo.
const dino = document.querySelector('.dino');

// Seleciona o elemento do HTML que representa o cenário do jogo.
// É dentro dele que os cactos serão criados.
const background = document.querySelector('.background');

// Seleciona o botão de iniciar no HTML pelo id "startButton".
// Esse botão será usado para começar o jogo.
const startButton = document.getElementById('startButton');

// Seleciona o elemento que exibirá mensagens na tela,
// como por exemplo "Fim de jogo".
const gameMessage = document.getElementById('gameMessage');

// Seleciona o elemento da pontuação.
const scoreElement = document.getElementById('score');


// Cria uma variável para controlar se o Dino está pulando.
// Começa como false porque no início ele está parado no chão.
let isJumping = false;

// Cria uma variável para controlar se o jogo acabou.
// Começa como false porque o jogo ainda não terminou.
let isGameOver = false;

// Cria uma variável para controlar se o jogo já começou.
// Começa como false porque o jogador ainda não clicou em iniciar.
let gameStarted = false;

// Cria uma variável para guardar a posição vertical do Dino.
// Começa com 0, ou seja, no chão.
let position = 0;

// Cria uma variável para a velocidade vertical do Dino.
let velocity = 0;

// Cria uma variável para a gravidade.
const gravity = -1;

// Cria uma variável para a força do pulo.
const jumpForce = 26;

// Cria uma variável para a pontuação.
let score = 0;

// Cria uma variável para o intervalo da pontuação.
// let scoreInterval;

// Array para armazenar os cactos ativos.
let cacti = [];

// ID da animação do jogo.
let gameLoopId;

// Cria a função para atualizar a pontuação na tela.
function updateScore() {
    scoreElement.textContent = 'Pontuação: ' + score;
}


// Cria a função que será executada quando o jogador pressionar uma tecla.
function handleKeyUp(event) {
  
  // Verifica se o jogo ainda não começou ou se já acabou.
  // Se uma dessas condições for verdadeira, a função é encerrada.
  // Isso impede o Dino de pular antes do início ou depois do fim do jogo.
  if (!gameStarted || isGameOver) return;

  // Verifica se a tecla pressionada foi a barra de espaço.
  // O código 32 representa a tecla espaço.
  if (event.keyCode === 32) {

    // Verifica se o Dino não está pulando no momento.
    // Isso evita que ele comece vários pulos ao mesmo tempo.
    if (!isJumping) {
      jump();
    }
  }
}


// Cria a função responsável por iniciar o jogo.
// Essa função será chamada quando o jogador clicar no botão Iniciar.
function startGame() {

  // Verifica se o jogo já foi iniciado.
  // Se já estiver em execução, a função para aqui.
  // Isso evita múltiplos cliques iniciando o jogo várias vezes.
  if (gameStarted) return;

  // Marca que o jogo começou.
  gameStarted = true;

  // Garante que o estado de fim de jogo esteja desligado.
  isGameOver = false;

  // Garante que o Dino não comece marcado como pulando.
  isJumping = false;

  // Reinicia a posição do Dino no chão.
  position = 0;
  velocity = 0;

  // Define visualmente o Dino no chão.
  dino.style.transform = 'translateY(0)';

  // Define a imagem original do Dino.
  dino.style.backgroundImage = 'url(img/v3.png)';

  // Define o tamanho original.
  dino.style.width = '250px';
  dino.style.height = '125px';

  // Reinicia a pontuação.
  score = 0;
  updateScore();

  // Mostra a pontuação.
  scoreElement.classList.remove('hidden');

  // Limpa qualquer mensagem anterior da tela,
  // como por exemplo "Fim de jogo".
  gameMessage.textContent = '';

  // Desabilita o botão Iniciar depois do clique.
  // Isso impede novos cliques durante a partida.
  startButton.disabled = true;

  // Esconde o cabeçalho durante o jogo.
  document.querySelector('header').classList.add('hidden');

  // Remove a classe "hidden" do cenário.
  // Isso faz o cenário aparecer somente quando o jogo começa.
  background.classList.remove('hidden');

  // Faz a animação do fundo começar a rodar.
  // Antes disso, ela estava pausada.
  background.style.animationPlayState = 'running';

  // Limpa cactos anteriores.
  cacti.forEach(cactus => cactus.element.remove());
  cacti = [];

  // Inicia o loop do jogo.
  gameLoop();

  // Chama a função que começa a criar os cactos.
  // A partir daqui o jogo entra em funcionamento.
  createCactus();
}


// Cria a função responsável pelo pulo do Dino.
function jump() {

  // Verifica se o Dino não está pulando.
  if (!isJumping) {
    isJumping = true;
    velocity = jumpForce;

    // Muda a imagem do Dino para a de pulo.
    dino.style.backgroundImage = 'url(img/pulo.jpg)';

    // Mantém o tamanho original durante o pulo.
    dino.style.width = '250px';
    dino.style.height = '125px';
  }
}


// Cria a função do loop principal do jogo.
function gameLoop() {
  if (!gameStarted || isGameOver) return;

  // Atualiza a posição do Dino.
  if (isJumping) {
    velocity += gravity;
    position += velocity;

    if (position <= 0) {
      position = 0;
      velocity = 0;
      isJumping = false;

      // Volta a imagem original do Dino.
      dino.style.backgroundImage = 'url(img/v3.png)';

      // Volta ao tamanho original.
      dino.style.width = '250px';
      dino.style.height = '125px';
    }

    dino.style.transform = 'translateY(-' + position + 'px)';
  }

  // Atualiza os cactos.
  cacti.forEach((cactus, index) => {
    cactus.position -= 10;
    cactus.element.style.transform = 'translateX(' + cactus.position + 'px)';

    // Verifica se o cacto saiu da tela.
    if (cactus.position < -60) {
      cactus.element.remove();
      cacti.splice(index, 1);
    } else {
      // Verifica colisão.
      if (cactus.position < 300 && position < 20) {
        gameOver();
        return;
      }

      // Verifica se passou.
      if (cactus.position < 50 && !cactus.passed) {
        score += 10;
        updateScore();
        cactus.passed = true;
      }
    }
  });

  // Continua o loop.
  gameLoopId = requestAnimationFrame(gameLoop);
}


// Cria a função responsável por gerar os cactos.
function createCactus() {
  if (!gameStarted || isGameOver) return;

  // Cria um novo elemento div para representar o cacto.
  const cactusElement = document.createElement('div');
  cactusElement.classList.add('cactus');
  background.appendChild(cactusElement);

  // Adiciona ao array de cactos.
  const cactus = {
    element: cactusElement,
    position: 1500,
    passed: false
  };
  cacti.push(cactus);

  // Agenda o próximo cacto.
  const randomTime = Math.random() * 6000 + 3000;
  setTimeout(createCactus, randomTime);
}


// Cria a função para finalizar o jogo.
function gameOver() {
  isGameOver = true;
  gameStarted = false;

  // Para o loop do jogo.
  cancelAnimationFrame(gameLoopId);

  // Mostra a mensagem de fim de jogo na tela.
  gameMessage.textContent = 'Fim de jogo';

  // Esconde o cenário e para a animação.
  background.classList.add('hidden');
  background.style.animationPlayState = 'paused';

  // Remove todos os cactos restantes.
  cacti.forEach(cactus => cactus.element.remove());
  cacti = [];

  // Mostra o cabeçalho novamente.
  document.querySelector('header').classList.remove('hidden');

  // Reabilita o botão Iniciar para uma nova partida.
  startButton.disabled = false;

  // Esconde a pontuação.
  scoreElement.classList.add('hidden');
}


// Adiciona um evento ao teclado.
// Quando o jogador pressionar uma tecla, a função handleKeyUp será executada.
document.addEventListener('keypress', handleKeyUp);

// Adiciona um evento de clique ao botão Iniciar.
// Quando o jogador clicar no botão, a função startGame será executada.
startButton.addEventListener('click', startGame);
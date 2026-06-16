// ==========================================
// Basecamp Coffee Personality Quiz — Logic
// Простая HTML/JS-версия без Node.js
// ==========================================

const personalities = {
  sweet: {
    title: 'Сладкий Энтузиаст',
    coffee: 'Карамельный Латте',
    emoji: '🍯',
    tagline: 'Жизнь слишком коротка для горького.',
    description:
      'Ты выбираешь мягкость, сладость и маленькие радости. Твой кофейный ритуал — это момент удовольствия, который делает день теплее.',
  },
  social: {
    title: 'Социальная Бабочка',
    coffee: 'Капучино',
    emoji: '🫶',
    tagline: 'Кофе лучше в компании.',
    description:
      'Для тебя кофе — это повод встретиться, поговорить и почувствовать связь. Ты оживляешь любую кофейню своим настроением.',
  },
  healthy: {
    title: 'Здоровяк',
    coffee: 'Американо с овсяным молоком',
    emoji: '🌿',
    tagline: 'Баланс в каждом глотке.',
    description:
      'Ты ценишь лёгкость, ясность и устойчивые привычки. Твой кофе поддерживает ритм дня, а не сбивает его.',
  },
  treat: {
    title: 'Избалованное Угощение',
    coffee: 'Мокка со взбитыми сливками',
    emoji: '✨',
    tagline: 'Кофе — это десерт.',
    description:
      'Ты умеешь радоваться моменту и не боишься побаловать себя. Твой напиток — это настроение, награда и маленький праздник.',
  },
};

const questions = [
  {
    text: 'Как выглядит твой идеальный выходной?',
    answers: [
      { text: '🍯 Бранч, выпечка и что-то сладкое к кофе', personality: 'sweet' },
      { text: '🫶 Встреча с друзьями в любимой кофейне', personality: 'social' },
      { text: '🌿 Прогулка, свежий воздух и спокойный ритуал', personality: 'healthy' },
      { text: '✨ Мокка, плед и маленький праздник для себя', personality: 'treat' },
    ],
  },
  {
    text: 'Ты заходишь в новую кофейню. Что выберешь?',
    answers: [
      { text: '🍮 Что-нибудь мягкое, сладкое и понятное', personality: 'sweet' },
      { text: '☕ То, что советует бариста — люблю поговорить', personality: 'social' },
      { text: '🌱 Что-то лёгкое, не слишком сладкое, можно с овсяным молоком', personality: 'healthy' },
      { text: '🍫 Самый красивый напиток с шоколадом или сливками', personality: 'treat' },
    ],
  },
  {
    text: 'После тяжёлого дня тебе хочется…',
    answers: [
      { text: '🍬 Чего-то сладкого и comforting', personality: 'sweet' },
      { text: '👯 Встретиться с кем-то и выговориться', personality: 'social' },
      { text: '🧘 Спокойной прогулки и напитка без лишнего сахара', personality: 'healthy' },
      { text: '🎁 Побаловать себя без чувства вины', personality: 'treat' },
    ],
  },
  {
    text: 'Какой завтрак тебе ближе?',
    answers: [
      { text: '🥐 Круассан и карамельный латте', personality: 'sweet' },
      { text: '🍳 Завтрак с друзьями и много разговоров', personality: 'social' },
      { text: '🥣 Овсянка, фрукты и аккуратный кофе', personality: 'healthy' },
      { text: '🧇 Вафли, сироп и «сегодня можно всё»', personality: 'treat' },
    ],
  },
  {
    text: 'Твой стиль планирования дня:',
    answers: [
      { text: '🌤 Главное — оставить место для приятного', personality: 'sweet' },
      { text: '📲 Сначала написать людям и договориться о встрече', personality: 'social' },
      { text: '✅ Список дел, прогулка, вода, кофе — баланс', personality: 'healthy' },
      { text: '🛋 План? Сделать день максимально вкусным и уютным', personality: 'treat' },
    ],
  },
  {
    text: 'Что для тебя кофе?',
    answers: [
      { text: '💛 Маленькая сладкая радость в течение дня', personality: 'sweet' },
      { text: '💬 Повод встретиться и поговорить', personality: 'social' },
      { text: '🌿 Часть здорового ежедневного ритуала', personality: 'healthy' },
      { text: '🍰 Десерт, настроение и награда в одном стакане', personality: 'treat' },
    ],
  },
];

let currentQuestion = 0;
let scores = {
  sweet: 0,
  social: 0,
  healthy: 0,
  treat: 0,
};

const startScreen = document.getElementById('screen-start');
const questionScreen = document.getElementById('screen-question');
const resultScreen = document.getElementById('screen-result');
const startButton = document.getElementById('btn-start');
const restartButton = document.getElementById('btn-restart');
const questionNumber = document.getElementById('q-num');
const questionText = document.getElementById('q-text');
const answersWrap = document.getElementById('answers-wrap');
const progressFill = document.getElementById('progress-fill');

const resultEmoji = document.getElementById('result-emoji');
const resultTitle = document.getElementById('result-title');
const resultCoffee = document.getElementById('result-coffee');
const resultTagline = document.getElementById('result-tagline');
const resultDesc = document.getElementById('result-desc');

function showScreen(screen) {
  startScreen.classList.remove('visible');
  questionScreen.classList.remove('visible');
  resultScreen.classList.remove('visible');
  screen.classList.add('visible');
}

function startQuiz() {
  currentQuestion = 0;
  scores = {
    sweet: 0,
    social: 0,
    healthy: 0,
    treat: 0,
  };
  showQuestion();
}

function showQuestion() {
  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  questionNumber.textContent = currentQuestion + 1;
  questionText.textContent = question.text;
  progressFill.style.width = `${progress}%`;
  answersWrap.innerHTML = '';

  question.answers.forEach((answer) => {
    const button = document.createElement('button');
    button.textContent = answer.text;
    button.addEventListener('click', () => selectAnswer(answer.personality));
    answersWrap.appendChild(button);
  });

  showScreen(questionScreen);
}

function selectAnswer(personality) {
  scores[personality] += 1;
  currentQuestion += 1;

  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function getTopPersonality() {
  const entries = Object.entries(scores);
  entries.sort((a, b) => b[1] - a[1]);
  return entries[0][0];
}

function showResult() {
  const topKey = getTopPersonality();
  const result = personalities[topKey];

  resultEmoji.textContent = result.emoji;
  resultTitle.textContent = `Ты — ${result.title}`;
  resultCoffee.textContent = `Твой кофе: ${result.coffee}`;
  resultTagline.textContent = result.tagline;
  resultDesc.textContent = result.description;

  showScreen(resultScreen);
}

startButton.addEventListener('click', startQuiz);
restartButton.addEventListener('click', startQuiz);

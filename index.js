let score = 0;
let time = 0;
let round = 0;
let timer = null;
let flower = 0;
let roundActive = false;

const hands = document.querySelectorAll('.hand');
const next = document.getElementById('next');
const result = document.getElementById('result');
const status = document.getElementById('status');
const goal = 5;

const getRandom = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

const updateTime = () => {
  const minutes = Math.floor(time / 60);
  const seconds = time % 60;

  document.getElementById('time').innerText =
    String(minutes).padStart(2, '0') + ':' + String(seconds).padStart(2, '0');
};

const updateScore = () => {
  document.getElementById('score').innerText = score.toLocaleString('fa-IR');
  document.getElementById('progress').style.width = (score / goal) * 100 + '%';
};

const startRound = () => {
  if (score === goal || roundActive) return;

  flower = getRandom(1, 6);
  round++;
  roundActive = true;

  document.getElementById('round').innerText = round.toLocaleString('fa-IR');

  next.disabled = true;
  status.innerText = 'در حال بازی';
  result.innerText = 'یکی از شش دست را انتخاب کن!';

  hands.forEach((hand) => {
    hand.classList.remove('flower', 'wrong');
    hand.querySelector('.icon').innerText = '✊';
    hand.disabled = false;
  });

  if (timer === null) {
    timer = setInterval(() => {
      time++;
      updateTime();
    }, 1000);
  }
};

const guess = (number) => {
  if (!roundActive) return;

  roundActive = false;

  const flowerHand = hands[flower - 1];
  flowerHand.classList.add('flower');
  flowerHand.querySelector('.icon').innerText = '✿';

  hands.forEach((hand) => {
    hand.disabled = true;
  });

  if (number === flower) {
    score++;
    status.innerText = 'درست! +۱';
    result.innerText = 'آفرین! گل رو پیدا کردی.';
    updateScore();
  } else {
    hands[number - 1].classList.add('wrong');
    hands[number - 1].querySelector('.icon').innerText = '✋';
    status.innerText = 'پوچ';
    result.innerText = 'این دست پوچ بود؛ گل در دست سبز قرار داشت.';
  }

  if (score === goal) {
    clearInterval(timer);
    timer = null;
    status.innerText = 'برنده شدی!';
    result.innerText = 'تبریک! پنج گل پیدا کردی. زمان ثبت شد.';
    next.innerText = 'پایان بازی';
    next.disabled = true;
  } else {
    next.innerText = 'راند بعدی ←';
    next.disabled = false;
  }
};

const restart = () => {
  clearInterval(timer);
  timer = null;
  score = 0;
  time = 0;
  round = 0;
  flower = 0;
  roundActive = false;

  updateTime();
  updateScore();

  document.getElementById('round').innerText = '۱';
  status.innerText = 'آماده‌ به بازی';
  result.innerText = 'شروع کن و یک دست را انتخاب کن.';

  hands.forEach((hand) => {
    hand.classList.remove('flower', 'wrong');
    hand.querySelector('.icon').innerText = '✊';
    hand.disabled = true;
  });

  next.innerText = 'شروع بازی ←';
  next.disabled = false;
};

next.addEventListener('click', startRound);
document.getElementById('restart').addEventListener('click', restart);

hands.forEach((hand) => {
  hand.addEventListener('click', () => guess(Number(hand.dataset.number)));
});

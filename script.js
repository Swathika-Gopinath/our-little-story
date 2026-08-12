/*
  23 QUESTIONS ABOUT US ❤️
  Personalized birthday game.
*/

const questions = [
  {
    question: "Where was our first date? ❤️",
    answers: ["Alagar Kovil", "Thiruparakundram Park", "Namma cafe", "Vishal mall"],
    correct: 0,
    correctText: "YESSS! Our first date.Alagu pilla 🥹❤️",
    wrongText: "HOW did you forget our first date?! 😭"
  },
  {
    question: "Which place do we always go together? 📍",
    answers: ["Highway ride", "Alagar Kovil", "Home", "Iyerbanglow"],
    correct: 0,
    correctText: "Our little regular place.Jammunu okkanthutu varuven...lifelong.. ❤️",
    wrongText: "Nope! Think about all those times we've gone there. 👀"
  },
  {
    question: "Out of Madurai, CBE, Chennai and Bangalore... which city do I love the most? 🏙️",
    answers: ["Chennai", "Bangalore", "Madurai", "Coimbatore"],
    correct: 2,
    correctText: "MADURAI! Obviously.Seekaram vanthuduren thangoo... 😌❤️",
    wrongText: "Sir... you have been informed about this many times. 😂"
  },
  {
    question: "What is my favourite nickname for you? 🐶",
    answers: ["Kutty Naaiiiii", "Alagu pilla", "kuchuupuchuuu", "amu maa"],
    correct: 0,
    correctText: "KUTTY NAAAAAIIIIII!yen kuttyyyy naaiiiiii 😂❤️",
    wrongText: "Nope. How dare you forget your official title. 😭"
  },
  {
    question: "What do I always do that gets me scolded by you? 📱",
    answers: ["Put my phone on silent", "going late to office", "Not watching the sent reels", "not going to medical"],
    correct: 0,
    correctText: "Correct. And yes, I will probably do it again.eeee 😂",
    wrongText: "You literally scold me for this! 😭"
  },
  {
    question: "What was the hilarious thing I wrongly identified? 💀",
    answers: ["A chimney and a mosque", "A bus and a train", "A dog and a cat", "A hotel and a hospital"],
    correct: 0,
    correctText: "Theriyama solliten athuku ivalo siripa... 😭😂",
    wrongText: "That incident deserves to be remembered forever. 😂"
  },
  {
    question: "What is my favourite place? 🏠❤️",
    answers: ["Our home in mdu", "home in cbe", "School", "College"],
    correct: 0,
    correctText: "Home in mdu. Because we had a lott of memories there . 🥹❤️",
    wrongText: "Nope. You should know where my heart feels happiest. 🥺"
  },
  {
    question: "Which shirt of yours is my absolute favourite? 👔",
    answers: [
      "The Chinese-collar shirt you wore to Bangalore",
      "The shirt u wore on first bus travel",
      "Your white formal shirt u wear everyday",
      "The blue checked shirt i bought u"
    ],
    correct: 0,
    correctText: "THAT ONE. Aiyooo konnuta da....seriyana alagu...anaiku full ah sight adichen 😭❤️",
    wrongText: "Wrong. I clearly have a favourite! 😂"
  },
  {
    question: "What is the best gift I have received from you? ",
    answers: ["The Harry Potter book", "The Red dress on my bday", "The silver earing", "The pencil potrait of me"],
    correct: 0,
    correctText: "My Harry Potter book.Lifetime memoryyyyy gem nga 🥹⚡❤️",
    wrongText: "Nope! Think about the gift that made your Harry Potter girl happiest. 👀"
  },
  {
    question: "What was the FIRST gift you ever gave me? ",
    answers: ["A lollipop", "Pen", "5 star on ur bday", "Diary milk"],
    correct: 0,
    correctText: "THE LOLLIPOP!green apple.. 🍭❤️",
    wrongText: "That's not the first one! 😭"
  },
  {
    question: "What was the very first song you sang looking at me? 🎶",
    answers: [
      "Thangame unna tha",
      "Munbe Vaa ",
      "Vaseegara",
      "Kaathalae Kaathalae"
    ],
    correct: 0,
    correctText: "🥹❤️ Ithula than da vilunthene...That song is permanently part of our story.",
    wrongText: "Nope! Think back to that very first song. 🎶"
  },
  {
    question: "Which gift from you do I always carry with me? ",
    answers: ["Cheeky, the panda doll", "The earing", "The Harry Potter book", "the green dress"],
    correct: 0,
    correctText: "CHEEKY! 🐼❤️ My little travel buddy.Without him my days would be sooo worse amu ma",
    wrongText: "Nooo! You forgot about Cheeky?! 😭"
  },
  {
    question: "What are the two things about you that I love looking at the most? 👀",
    answers: ["Your hair and lips", "Your eyes and hands", "Your smile and nose", "Your beard and eyebrows"],
    correct: 0,
    correctText: "Your hair + lips.Aiyoooo kollaaaa alaguuu... 😌❤️",
    wrongText: "You really thought I wouldn't tell you? 😂"
  },
  {
    question: "What do I absolutely HATE you doing? 😭",
    answers: ["Cutting your hair", "Buying new clothes", "Playing games", "Going out with friends"],
    correct: 0,
    correctText: "YES. LEAVE THAT HAIR ALONE. 😭❤️",
    wrongText: "Wrong! You know exactly what I hate. 😂"
  },
  {
    question: "Which handmade gift I gave you is your favourite? 🎁",
    answers: [
      'The slide card saying “Yaruda antha paiyen, na tha antha paiyen”',
      "The handmade photo frame with the fire tissue paper",
      "The every day notes i gave u",
      "The handmade notes"
    ],
    correct: 0,
    correctText: "THE ICONIC SLIDE CARD.My cute kutty gundu pilla kai irukum athula 😂❤️",
    wrongText: "Nope! You know which handmade gift made you laugh the most. 👀"
  },
  {
    question: "How tall is your girl? 📏",
    answers: ["152.5 cm", "155.5 cm", "158 cm", "160 cm"],
    correct: 1,
    correctText: "155.5 cm! You know my stats. 😂❤️",
    wrongText: "Sir, you need to pay more attention. 😭"
  },
  {
    question: "What is my hip size? 👀",
    answers: ["22", "24", "26", "28"],
    correct: 1,
    correctText: "24! 😌 Ahaannnn epdi da theriyum gunda",
    wrongText: "Wrong! This was supposed to be easy for you. 😂"
  },
  {
    question: "Okay, VERY important: do I love you or my sister the most? 😌❤️",
    answers: ["My sister", "Both exactly the same", "You", "I refuse to answer"],
    correct: 2,
    correctText: "YOU. Obviously. 😌❤️ summa tha sonnen aadatha di alagu gundu",
    wrongText: "EXCUSE ME?! 😭 We need to talk."
  },
  {
    question: "Who is the one person in your family I love the most? 🥹",
    answers: ["Your amma", "Your sister", "Your akka ponnu", "Your appa"],
    correct: 0,
    correctText: "Your amma. ❤️ She has my heart too.Of coure will take the best care of her thango. 🥹",
    wrongText: "Nope! You know who my favourite is. ❤️"
  },
  {
    question: "What kind of wedding do I dream about for us? 💍🌊",
    answers: ["A huge city wedding", "A beach-side wedding", "A mountain wedding", "A palace wedding"],
    correct: 1,
    correctText: "A BEACH-SIDE WEDDING. 🌊💍❤️ You better remember this.",
    wrongText: "Wrong! I've told you my dream. 😭🌊"
  },
  {
    question: "What is one thing you do that will ALWAYS make my heart flutter? 🦋",
    answers: [
      "Click/wink one eye at me",
      "Buy me food",
      "Call me randomly",
      "Send me memes"
    ],
    correct: 0,
    correctText: "THAT ONE-EYE WINK.Ahhhhh vilunthutenga 🦋😭❤️",
    wrongText: "Nope! You know exactly what makes me melt. 👀"
  },
  {
    question: "What is the one habit of yours I SO badly want to learn? ⏰",
    answers: ["Punctuality", "Cooking", "Waking up early", "Keeping things organised"],
    correct: 0,
    correctText: "PUNCTUALITY. ⏰😂 I really need that skill.",
    wrongText: "Nope! You know the one thing I keep saying I want to learn from you. 😭"
  },
  {
    question: "FINAL TEST 👀 — Which pair of eyes belongs to your girlfriend?",
    imageQuestion: true,
    answers: [
      { src: "images/eye_correct.jpg", label: "A", correct: true },
      { src: "images/eye_option_2.jpg", label: "B", correct: false },
      { src: "images/eye_option_3.jpg", label: "C", correct: false }
    ],
    correctText: "YOU KNOW THOSE EYES. 🥹❤️ 23/23!",
    wrongText: "THOSE ARE NOT MY EYES 😭 Look at me properly!"
  }
];

let current = 0;
let score = 0;
let answered = false;
let currentOptions = [];

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const rewardScreen = document.getElementById("reward-screen");
const proposalScreen = document.getElementById("proposal-screen");
const yesScreen = document.getElementById("yes-screen");

const questionEl = document.getElementById("question");
const questionNumberEl = document.getElementById("question-number");
const answersEl = document.getElementById("answers");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");
const progressEl = document.getElementById("progress");
const scoreEl = document.getElementById("score");
const progressFill = document.getElementById("progress-fill");

function showScreen(screen) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  screen.classList.add("active");
}

function shuffle(array) {
  return [...array].sort(() => Math.random() - 0.5);
}

document.getElementById("start-btn").addEventListener("click", () => {
  current = 0;
  score = 0;
  showScreen(quizScreen);
  loadQuestion();
});

function loadQuestion() {
  answered = false;
  const q = questions[current];

  progressEl.textContent = `Question ${current + 1} / ${questions.length}`;
  scoreEl.textContent = `❤️ ${score}`;
  questionNumberEl.textContent = `QUESTION ${String(current + 1).padStart(2, "0")}`;
  questionEl.textContent = q.question;
  progressFill.style.width = `${((current + 1) / questions.length) * 100}%`;

  answersEl.innerHTML = "";
  feedbackEl.textContent = "";
  nextBtn.classList.add("hidden");

  currentOptions = shuffle(q.answers);

  currentOptions.forEach((answer, index) => {
    const button = document.createElement("button");
    button.className = q.imageQuestion ? "answer image-answer" : "answer";

    if (q.imageQuestion) {
      button.innerHTML = `
        <img src="${answer.src}" alt="Eye option ${answer.label}">
        <span class="label">OPTION ${answer.label}</span>
      `;
    } else {
      button.textContent = answer;
    }

    button.addEventListener("click", () => chooseAnswer(index));
    answersEl.appendChild(button);
  });
}

function chooseAnswer(selected) {
  if (answered) return;
  answered = true;

  const q = questions[current];
  const buttons = [...document.querySelectorAll(".answer")];

  buttons.forEach((button, index) => {
    button.disabled = true;
    const option = currentOptions[index];

    if (q.imageQuestion) {
      if (option.correct) button.classList.add("correct");
      if (index === selected && !option.correct) button.classList.add("wrong");
    } else {
      const originalCorrect = q.answers[q.correct];
      if (option === originalCorrect) button.classList.add("correct");
      if (index === selected && option !== originalCorrect) button.classList.add("wrong");
    }
  });

  const isCorrect = q.imageQuestion
    ? currentOptions[selected].correct
    : currentOptions[selected] === q.answers[q.correct];

  if (isCorrect) {
    score++;
    feedbackEl.textContent = q.correctText;
  } else {
    feedbackEl.textContent = q.wrongText;
  }

  scoreEl.textContent = `❤️ ${score}`;
  nextBtn.classList.remove("hidden");
}

nextBtn.addEventListener("click", () => {
  current++;

  if (current < questions.length) {
    loadQuestion();
  } else {
    showResults();
  }
});

function showResults() {
  showScreen(resultScreen);

  const total = questions.length;
  document.getElementById("result-score").textContent = `${score} / ${total}`;

  let title, message, emoji;
  const rewardBtn = document.getElementById("reward-btn");

  if (score >= 18) {
    emoji = score === total ? "👑" : "🥹";
    title = score === total ? "BOYFRIEND OF THE YEAR" : "YOU KNOW YOUR GIRL! ❤️";
    message = score === total
      ? "23 out of 23?! Okay wow. You actually remembered everything. You officially unlocked the best reward. 😌❤️"
      : "Okayyy, you actually pay attention. You remembered most of our little things, so you've earned your reward. ❤️";
    rewardBtn.textContent = "UNLOCK MY REWARD 🔓";
    rewardBtn.disabled = false;
    rewardBtn.style.opacity = "1";
  } else {
    emoji = score >= 12 ? "😂" : "😭";
    title = score >= 12 ? "ALMOST THERE..." : "WHO ARE YOU? 😭";
    message = `You got ${score}, but you need at least 18/23 to unlock the reward. You know what that means... try again. 👀`;
    rewardBtn.textContent = "REWARD LOCKED 🔒";
    rewardBtn.disabled = true;
    rewardBtn.style.opacity = ".55";
  }

  document.getElementById("result-emoji").textContent = emoji;
  document.getElementById("result-title").textContent = title;
  document.getElementById("result-message").textContent = message;
}

document.getElementById("reward-btn").addEventListener("click", () => {
  if (score < 18) return;
  showScreen(rewardScreen);
});

document.getElementById("retry-btn").addEventListener("click", () => {
  current = 0;
  score = 0;
  showScreen(quizScreen);
  loadQuestion();
});

document.getElementById("reveal-btn").addEventListener("click", () => {
  document.getElementById("gift-box").classList.add("hidden");
  document.getElementById("reveal-btn").classList.add("hidden");
  document.getElementById("photo-reveal").classList.remove("hidden");
  makeConfetti();
  // Stay on the gift-reveal page. The player chooses when to continue.
});

document.getElementById("continue-btn").addEventListener("click", () => {
  showScreen(proposalScreen);
  resetNoButton();
});

const noBtn = document.getElementById("no-btn");
const noMessage = document.getElementById("no-message");
const proposalButtons = document.getElementById("proposal-buttons");

const noMessages = [
  "Nice try da kanna. 😌",
  "oiiiiii,enna da unnaku ipo? 👀",
  "You know that's not an option, right? 😂",
  "Kutty Naaiiiii... just press YES. ❤️",
  "Illa ennaku puriyala. 😭",
  "unnaku na tha da kanna. 😌👑"
];
let noAttempts = 0;

function resetNoButton() {
  noAttempts = 0;
  noMessage.textContent = "";
  noBtn.style.position = "relative";
  noBtn.style.left = "0px";
  noBtn.style.top = "0px";
}

function moveNoButton() {
  const box = proposalButtons.getBoundingClientRect();
  const btn = noBtn.getBoundingClientRect();
  const maxX = Math.max(40, box.width - btn.width);
  const maxY = 120;
  const x = Math.random() * maxX - maxX / 2;
  const y = Math.random() * maxY - maxY / 2;

  noBtn.style.position = "relative";
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
  noAttempts++;
  noMessage.textContent = noMessages[Math.min(noAttempts - 1, noMessages.length - 1)];
}

// Laptop-only version: the NO button escapes whenever the cursor gets near it.
noBtn.addEventListener("mouseenter", moveNoButton);
noBtn.addEventListener("focus", moveNoButton);
noBtn.addEventListener("click", (event) => {
  event.preventDefault();
  moveNoButton();
});

document.getElementById("yes-btn").addEventListener("click", () => {
  showScreen(yesScreen);
  makeConfetti();
});

function makeConfetti() {
  const symbols = ["❤️", "💕", "✨", "🎉", "🥳", "🌸"];
  for (let i = 0; i < 55; i++) {
    const item = document.createElement("span");
    item.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    item.style.position = "fixed";
    item.style.left = Math.random() * 100 + "vw";
    item.style.top = "-20px";
    item.style.fontSize = (14 + Math.random() * 18) + "px";
    item.style.zIndex = "20";
    item.style.transition = "transform 2.5s linear, opacity 2.5s";
    document.body.appendChild(item);

    requestAnimationFrame(() => {
      item.style.transform =
        `translateY(${window.innerHeight + 80}px) rotate(${Math.random() * 720 - 360}deg)`;
      item.style.opacity = "0";
    });

    setTimeout(() => item.remove(), 2700);
  }
}

function createFloatingHearts() {
  const container = document.querySelector(".floating-hearts");
  for (let i = 15; i--;) {
    const heart = document.createElement("span");
    heart.textContent = Math.random() > .5 ? "♡" : "♥";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (8 + Math.random() * 8) + "s";
    heart.style.animationDelay = (-Math.random() * 12) + "s";
    container.appendChild(heart);
  }
}

createFloatingHearts();

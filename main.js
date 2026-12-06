// =====================================
// BACKGROUND STARS
// =====================================

const starsContainer = document.getElementById("stars");

for (let i = 0; i < 45; i++) {
  const star = document.createElement("span");
  star.className = "star";
  star.textContent = "✦";
  star.style.left = Math.random() * 100 + "%";
  star.style.top = Math.random() * 100 + "%";
  star.style.fontSize = (Math.random() * 12 + 7) + "px";
  star.style.animationDelay = Math.random() * 3 + "s";
  starsContainer.appendChild(star);
}


// =====================================
// SCREEN NAVIGATION
// =====================================

function showScreen(id) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  document.getElementById(id).classList.add("active");
  window.scrollTo(0, 0);
}


// =====================================
// 17 SPECIAL QUESTIONS
// =====================================

const questions = [

  {
    q: "If I could travel anywhere right now, where would I go?",
    options: [
      "A. To Paris for a dreamy vacation. ✈️",
      "B. Anywhere with unlimited food. 🍜",
      "C. To your home, obviously. 🏡",
      "D. To a place where nobody can disturb me."
    ],
    correct: 2,
    reactions: [
      "Nice guess, but not quite! 🤭",
      "Food is tempting, but nope! 😂",
      "Correct! You know me! 💜",
      "Not this time! 😌"
    ]
  },

  {
    q: "If I had to choose between travelling, shopping, sleeping and eating, what would I choose first?",
    options: [
      "A. Travelling to somewhere dreamy. ✈️",
      "B. Shopping until the wallet gives up. 🛍️",
      "C. Eating everything in sight. 🍜",
      "D. Sleeping like there's no tomorrow. 😴"
    ],
    correct: 3,
    reactions: [
      "Not my first choice! 😂",
      "Shopping can wait! 🤭",
      "Food is always tempting, but no!",
      "Correct! Sleep wins! 😴💜"
    ]
  },

  {
    q: "What's the one thing that can instantly make my mood better?",
    options: [
      "A. Eight hours of uninterrupted sleep. 😴",
      "B. Chatpate food followed by ice cream. 🌶️🍦",
      "C. Unlimited gossip and entertainment. 😂",
      "D. A shopping spree with unlimited money. 🛍️"
    ],
    correct: 1,
    reactions: [
      "Sleep is good, but not the answer! 😴",
      "Correct! You know the way to my heart! 😂💜",
      "Gossip is tempting, but no!",
      "Maybe another day! 🤭"
    ]
  },

  {
    q: "What's the first word that comes to your mind when you think of me?",
    options: [
      "A. Mischievous Angel 😇",
      "B. Drama Queen 🎭",
      "C. Pagli 😂",
      "D. Favourite Headache 💀",
      "E. All of the above — because you're a complete package of drama, mischief and madness! 😂💜"
    ],
    reactions: [
      "Ohhh really am I mischievous with an angel face okkkk not bad I accept it 🤷🏻‍♀️",
      "Kya matlab me overacting drama karti hu 🙄",
      "Kya Me pagal hu 😠😒🙄!!!!!!!",
      "Ohhh tumhe me headache deti hu 🙂🙄",
      "🙄😒😑"
    ]
  },

  {
    q: "Do you think I'm innocent, mischievous or both?",
    options: [
      "A. Innocent Angel 😇",
      "B. Certified Trouble-maker 😈",
      "C. Innocent face, mischievous mind 🤭",
      "D. A little bit of everything — impossible to explain! 😂"
    ],
    reactions: [
      "Awwwwww 🥰🤗",
      "Ohhh itni trouble karti hu kya 😒",
      "Talent hai apna 😌",
      "🤪😼"
    ]
  },

  {
    q: "What was your first impression of me?",
    options: [
      "A. She's full of attitude. 😎",
      "B. She's actually sweet. 🥹",
      "C. I have no idea what I've gotten myself into. 💀",
      "D. She's a little crazy. 😂"
    ],
    reactions: [
      "😦😲",
      "🤗🥰",
      "🤨🙄",
      "🙃🤷🏻‍♀️😌"
    ]
  },

  {
    q: "Who is more likely to start an unnecessary argument?",
    options: [
      "A. Both of us. Double trouble! 💀",
      "B. Neither. We're too peaceful. 🤡",
      "C. Me, obviously. 😌",
      "D. You, the innocent-looking troublemaker. 😂"
    ],
    reactions: [
      "Yahhhh both of us but I am the innocent 😇",
      "Itna bada jhut",
      "10000% correct it's u 😅😅",
      "😲 kya matlab me karti hu 🙂🙄😑"
    ]
  },

  {
    q: "What is one memory from our friendship you'd never want to forget?",
    options: [
      "A. Our funniest and most chaotic chats. 😂",
      "B. Every little moment we've shared. 💜",
      "C. Our very first conversation. 💬",
      "D. The random late-night conversations. 🌙"
    ],
    reactions: [
      "That was really funny",
      "🫠 awwwwww",
      "🥹",
      "Feels good"
    ]
  },

  {
    q: "Who is more dramatic between us?",
    options: [
      "A. You, the drama king. 👑",
      "B. Both of us. No competition! 😂",
      "C. Depends on who is having a bad day. 💀",
      "D. Me, obviously. 🎭"
    ],
    reactions: [
      "Yeaahhsssss it's uuu",
      "Saameee vibeeee by the way",
      "Damn true",
      "Ohhh really itni drama karti hu kya 😒"
    ]
  },

  {
    q: "Which of our conversations do you remember the most?",
    options: [
      "A. Our deep and meaningful talks. 🌙",
      "B. Our random, nonsensical discussions. 🤡",
      "C. The conversations that went on longer than expected. 💬",
      "D. Our funniest conversations. 😂"
    ],
    reactions: [
      "Heiiinnn Sach me",
      "Really ye sab baate tum yaad rakhte ho",
      "Ommmgggggggg",
      "U like funny things"
    ]
  },

  {
    q: "Who started our first conversation?",
    options: [
      "A. Kaushal, the brave one. 😂",
      "B. Neither Shibani nor Kaushal remembers. 💀",
      "C. Shibani, obviously. 😌",
      "D. Both of them somehow. 🤝"
    ],
    reactions: [
      "Not gonna lie yesss it's uuuu",
      "😑",
      "!!!!!!",
      "🤔"
    ]
  },

  {
    q: "If Kaushal could ban one annoying habit of Shibani, what would it be?",
    options: [
      "A. Shibani's habit of asking too many questions. 😂",
      "B. Shibani's habit of teasing Kaushal for no reason. 😈",
      "C. Shibani's habit of overthinking everything. 🧠",
      "D. Shibani's habit of replying dramatically. 🎭"
    ],
    reactions: [
      "Itni sabal puchhti hu kya jo tum pareshan ho jaate ho",
      "Itna vi tease nhi karti ki pareshan ho jaao tum",
      "Itna vi overthinking nhi Karti me",
      "Ohhhh"
    ]
  },

  {
    q: "If Kaushal had to change his name tomorrow, what ridiculous nickname would he choose?",
    open: true
  },

  {
    q: "What's the first thing you would wish for yourself this birthday?",
    open: true
  },

  {
    q: "If you could receive one gift without knowing who sent it, what would you secretly hope for?",
    open: true
  },

  {
    q: "What would your perfect birthday celebration look like?",
    open: true
  },

  {
    q: "Describe your birthday mood using only three emojis.",
    open: true
  }

];

let questionIndex = 0;

function startQuiz() {
  questionIndex = 0;
  showScreen("quizScreen");
  displayQuestion();
}

function displayQuestion() {
  const question = questions[questionIndex];

  document.getElementById("questionNumber").textContent =
    `QUESTION ${questionIndex + 1} OF ${questions.length}`;

  document.getElementById("progressBar").style.width =
    ((questionIndex + 1) / questions.length * 100) + "%";

  document.getElementById("questionText").textContent = question.q;

  const area = document.getElementById("optionsArea");
  area.innerHTML = "";

  document.getElementById("feedback").textContent = "";
  document.getElementById("nextQuestionBtn").classList.add("hidden");

  if (question.open) {
    const answer = document.createElement("textarea");
    answer.className = "option-btn";
    answer.id = "writtenAnswer";
    answer.placeholder = "Type your answer here...";
    answer.rows = 4;
    answer.style.resize = "vertical";
    answer.style.fontFamily = "inherit";
    answer.style.width = "100%";
    area.appendChild(answer);

    const submit = document.createElement("button");
    submit.className = "primary-btn";
    submit.textContent = "Submit Answer";
    submit.onclick = submitWrittenAnswer;
    area.appendChild(submit);

    return;
  }

  question.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "option-btn";
    button.textContent = option;
    button.onclick = () => selectAnswer(index);
    area.appendChild(button);
  });
}

function selectAnswer(index) {
  const question = questions[questionIndex];
  const buttons = document.querySelectorAll("#optionsArea .option-btn");

  buttons.forEach(button => button.disabled = true);

  const feedback = document.getElementById("feedback");

  if (question.correct !== undefined) {
    feedback.textContent = question.reactions[index];
  } else {
    feedback.textContent = question.reactions[index];
  }

  document.getElementById("nextQuestionBtn").classList.remove("hidden");
}

function submitWrittenAnswer() {
  const answer = document.getElementById("writtenAnswer").value.trim();

  if (!answer) {
    document.getElementById("feedback").textContent =
      "Come on, don't leave this one blank! 🤭";
    return;
  }

  document.getElementById("writtenAnswer").disabled = true;

  const submit = document.querySelector("#optionsArea button");
  submit.disabled = true;

  document.getElementById("feedback").textContent =
    "Answer received! Moving on... 💜";

  document.getElementById("nextQuestionBtn").classList.remove("hidden");
}

function nextQuestion() {
  questionIndex++;

  if (questionIndex < questions.length) {
    displayQuestion();
  } else {
    showScreen("gamesIntro");
  }
}


// =====================================
// GAME 1: THIS OR THAT
// =====================================

const thisOrThatQuestions = [
  [
    "Would you rather listen to Shibani's 100 questions or answer 100 random riddles?",
    "Listen to 100 questions 😂",
    "Answer 100 riddles 🧠"
  ],
  [
    "Would you rather lose your phone for a week or lose access to your favourite food for a month?",
    "Phone for a week 📵",
    "Favourite food for a month 🍜"
  ],
  [
    "Would you rather have Shibani as your personal alarm clock or your personal news reporter?",
    "Personal alarm clock ⏰",
    "Personal news reporter 📰"
  ],
  [
    "Would you rather explain your entire chat history to your family or let Shibani read your search history?",
    "Explain chat history 😭",
    "Let Shibani read search history 💀"
  ],
  [
    "Would you rather be followed everywhere by a dancing chicken or have a dramatic background song play whenever you enter a room?",
    "Dancing chicken 🐔",
    "Dramatic background music 🎶"
  ],
  [
    "Would you rather switch voices with Shibani for one day or switch personalities with her?",
    "Switch voices 🎤",
    "Switch personalities 🤡"
  ],
  [
    "Would you rather let Shibani choose your outfit for a week or your profile picture for a year?",
    "Outfit for a week 👕",
    "Profile picture for a year 📸"
  ],
  [
    "Would you rather face 100 tiny versions of yourself or one giant version of Shibani?",
    "100 tiny versions of yourself 😭",
    "One giant Shibani 💀"
  ],
  [
    "Would you rather have every thought appear as a notification or have every lie announced by a loudspeaker?",
    "Thought notifications 📱",
    "Loudspeaker announcements 📢"
  ],
  [
    "Would you rather be called Tantrik Baba by everyone forever or have Shibani invent a new nickname for you every day?",
    "Tantrik Baba forever 🪄",
    "A new nickname every day 😂"
  ]
];

let thisIndex = 0;

function startGames() {
  thisIndex = 0;
  showScreen("gameOne");
  displayThisQuestion();
}

function displayThisQuestion() {
  const area = document.getElementById("thisOrThatArea");
  const question = thisOrThatQuestions[thisIndex];

  area.innerHTML = `
    <h3>Question ${thisIndex + 1} of ${thisOrThatQuestions.length}</h3>
    <p>${question[0]}</p>
    <div class="game-choice">
      <button class="game-option" onclick="chooseThis(0)">
        ${question[1]}
      </button>
      <button class="game-option" onclick="chooseThis(1)">
        ${question[2]}
      </button>
    </div>
  `;

  document.getElementById("thisFeedback").textContent = "";
  document.getElementById("thisNextBtn").classList.add("hidden");
}

function chooseThis(choice) {
  const buttons = document.querySelectorAll("#thisOrThatArea .game-option");
  buttons.forEach(button => button.disabled = true);

  document.getElementById("thisFeedback").textContent =
    choice === 0
      ? "Interesting choice! I'm judging you silently. 😂"
      : "Ohhh, that's your final answer? Noted! 🤭";

  document.getElementById("thisNextBtn").classList.remove("hidden");
}

function nextThisQuestion() {
  thisIndex++;

  if (thisIndex < thisOrThatQuestions.length) {
    displayThisQuestion();
  } else {
    showScreen("gameTwo");
    setupPredictions();
  }
}


// =====================================
// GAME 2: FUTURE PREDICTION
// =====================================

const predictions = [
  {
    card: "🔮 Prediction 1",
    result: "You will become famous one day, but your friends will still remember your embarrassing moments. 😂"
  },
  {
    card: "✨ Prediction 2",
    result: "A great adventure is waiting for you. Just don't forget to take snacks! 🍜"
  },
  {
    card: "💜 Prediction 3",
    result: "Your future contains happiness, success and at least 100 more random conversations."
  },
  {
    card: "🌙 Prediction 4",
    result: "You will achieve something amazing, and your biggest challenge will be staying humble. 😌"
  }
];

let predictionChosen = false;

function setupPredictions() {
  predictionChosen = false;

  const area = document.getElementById("predictionArea");
  area.innerHTML = "";

  document.getElementById("predictionResult").textContent = "";
  document.getElementById("predictionNextBtn").classList.add("hidden");

  predictions.forEach((prediction, index) => {
    const button = document.createElement("button");
    button.className = "prediction-card";
    button.textContent = prediction.card;
    button.onclick = () => choosePrediction(index);
    area.appendChild(button);
  });
}

function choosePrediction(index) {
  if (predictionChosen) return;
  predictionChosen = true;

  const buttons = document.querySelectorAll(".prediction-card");
  buttons.forEach(button => button.disabled = true);

  document.getElementById("predictionResult").textContent =
    predictions[index].result;

  document.getElementById("predictionNextBtn").classList.remove("hidden");
}


// =====================================
// GAME 3: WHEEL OF CHAOS
// =====================================

const wheelTasks = [
  "Describe Shibani in three completely random words! 😂",
  "Invent a ridiculous superhero name for yourself! 🦸",
  "Tell us one thing you would never admit easily! 🤭",
  "Create a new nickname for Shibani! 😈",
  "Describe your birthday mood using a movie title! 🎬",
  "Give your future self one funny piece of advice! 😂",
  "Say one random sentence dramatically! 🎭",
  "Declare yourself the official king of chaos! 👑"
];

let wheelSpun = false;

function spinWheel() {
  if (wheelSpun) return;

  wheelSpun = true;

  const wheel = document.getElementById("wheel");
  const button = document.getElementById("spinButton");

  button.disabled = true;
  wheel.classList.add("spinning");

  setTimeout(() => {
    wheel.classList.remove("spinning");

    const task = wheelTasks[
      Math.floor(Math.random() * wheelTasks.length)
    ];

    document.getElementById("wheelResult").textContent = task;

    document.getElementById("finishGamesBtn").classList.remove("hidden");
  }, 1500);
}


// =====================================
// 18TH BIRTHDAY CAKE CELEBRATION
// =====================================

// Create exactly 18 candles

const candleContainer = document.getElementById("candles");

for (let i = 0; i < 18; i++) {
  const candle = document.createElement("div");
  candle.className = "candle";

  const flame = document.createElement("span");
  flame.className = "flame";

  candle.appendChild(flame);
  candleContainer.appendChild(candle);
}


// Go to cake celebration

function unlockLetter() {
  showScreen("cakeCelebration");
}


// Blow the candles

function blowCandles() {
  const flames = document.querySelectorAll(".flame");

  flames.forEach(flame => {
    flame.classList.add("off");
  });

  document.getElementById("cakeMessage").textContent =
    "Wish made! Happy 18th Birthday, Kaushal! 🎂💜";

  document.getElementById("blowButton").classList.add("hidden");
  document.getElementById("afterBlow").classList.remove("hidden");

  createConfetti();
}


// Confetti celebration

function createConfetti() {
  const symbols = ["✨", "💜", "🎉", "🎊", "⭐", "💗"];

  for (let i = 0; i < 65; i++) {
    const piece = document.createElement("span");

    piece.className = "confetti";
    piece.textContent =
      symbols[Math.floor(Math.random() * symbols.length)];

    piece.style.left = Math.random() * 100 + "vw";
    piece.style.fontSize = (Math.random() * 15 + 12) + "px";
    piece.style.animationDuration =
      (Math.random() * 2 + 2) + "s";

    document.body.appendChild(piece);

    setTimeout(() => {
      piece.remove();
    }, 4500);
  }
}


// Open the birthday letter

function openBirthdayLetter() {
  showScreen("birthdayLetter");
}
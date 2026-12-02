const buttons = document.querySelectorAll(".choice")
const startScreen = document.querySelector("#start-screen")
const nameInput = document.querySelector("#name-input");
const startTitle = document.querySelector("#start-title")
const startButton = document.querySelector("#start-button");
const gameScreen = document.querySelector("#game-screen");
const health = document.querySelector("#health-bar");
const reika = document.querySelector("#reika");
const dialogueContainer = document.querySelector("#dialogue-container")
const speakingPlayer = document.querySelector("#player");
const dialogueText = document.querySelector("#dialogue");
const choiceButtons = document.querySelector("#choice");
const messageContainer = document.querySelector("#message-container");
const endingTitle = document.querySelector("#ending-title");
const endingMessage = document.querySelector("#ending-message");
const restart = document.querySelector("#restart-button");

let playerName = "";
let round = 1;
let wrongAnswer = 0;
let reikasMood = "neutral";
let gameOver = false;
let waitingForClick = false;

const TOTAL_ROUNDS = 6;
const MAX_WRONG_ANSWER = 3;

const ROUND_1 = "So, {player}-san... What do you do on your days off?";
const ROUND_1_CHOICES = ["I like going out and exploring new places.", "I mostly sleep and do nothing."];

const ROUND_2 = "Are you happy you get to go on a date with me?";
const ROUND_2_CHOICES = ["Of course! Ive been looking forward to this.", "I suppose it's aight so far."];

const ROUND_3 = "Would you prefer to talk to your partner every day?";
const ROUND_3_CHOICES = ["Definitely. I like knowing how their day went.", "Not necessarily. I like having my own space."]

const ROUND_4 = "How many times are you planning to call me today?";
const ROUND_4_CHOICES = ["As many times as you want.", "Once, to ask if you got home safely."];

const ROUND_5 = "If I suddenly disappeared, would {player}-san look for me?";
const ROUND_5_CHOICES = ["Of course. I'd be worried sick.", "I'd assume you ghosted me, so no."];

const ROUND_6 = "Is {player}-san falling for me?";
const ROUND_6_CHOICES = ["I think I already am...", "That's a crazy question to ask on a first date."]

const ROUND_1_ANSWER = ["Sounds nice! You better take me with you next time!", "...Hmm. Sounds like a waste of time."];
const ROUND_2_ANSWER = ["R-really? I was looking forward to it too!", "...just alright?"];
const ROUND_3_ANSWER = ["I like that! You better listen to my daily updates too!", "...So you think I would be a nuisance?"];
const ROUND_4_ANSWER = ["Huh...? Then as many times as I want?", "...Huh what? Just once?!"];
const ROUND_5_ANSWER = ["...Really? You'll definitely find me?", ".........You're useless."];
const ROUND_6_ANSWER = ["Huh...?! A-already?! ...Me too, idiot.", "NO IT'S NOT?!"];

const TITLE = document.createElement("h1")
TITLE.textContent = "デート";
TITLE.classList.add("start__title")
startTitle.append(TITLE);

function displayRounds() {
  moodChanger("default")
  
  let questions = "";
  let playerChoice = []
  if (round === 1) {
    questions = ROUND_1
    playerChoice = ROUND_1_CHOICES
  } else if (round === 2) {
    questions = ROUND_2
    playerChoice = ROUND_2_CHOICES
  } else if (round === 3) {
    questions = ROUND_3
    playerChoice = ROUND_3_CHOICES
  } else if (round === 4) {
    questions = ROUND_4
    playerChoice = ROUND_4_CHOICES
  } else if (round === 5) {
    questions = ROUND_5
    playerChoice = ROUND_5_CHOICES
  } else {
    questions = ROUND_6
    playerChoice = ROUND_6_CHOICES
  }
  
  speakingPlayer.textContent = "Reika";
  dialogueText.textContent = questions.replaceAll("{player}", playerName);
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].textContent = playerChoice[i];
  }
  choiceButtons.classList.remove("hidden");
  waitingForClick = false;
}

function gameStart() {
  const typedName = nameInput.value.trim();
  playerName = typedName;
  
  round = 1;
  wrongAnswer = 0;
  gameOver = false;
  health.textContent = "Wrong choices: 0 / " + MAX_WRONG_ANSWER;
  messageContainer.classList.add("hidden")
  startScreen.classList.add("hidden")
  gameScreen.classList.remove("hidden")
  moodChanger("default")
  displayRounds()
}

function moodChanger(mood) {
  document.body.classList.remove("mood-" + reikasMood.toLowerCase());
  document.body.classList.add("mood-" + mood.toLowerCase());
  reikasMood = mood;
  
  if (mood === "insane") {
    reika.src="./svg/INSANE.svg";
  } else if (mood === "pouty") {
    reika.src="./svg/POUTY.svg";
  } else if (mood === "ambitious") {
    reika.src="./svg/AMBITIOUS.svg";
  } else if (mood === "shy") {
    reika.src="./svg/SHY.svg";
  } else if (mood === "awkward") {
    reika.src="./svg/AWKWARD.svg"
  } else if (mood === "obsessed") {
    reika.src="./svg/OBSESSED.svg";
  } else {
    reika.src="./svg/DEFAULT.svg";
  }
}

function ChosenAnswer(answerNo) {
  if (waitingForClick === true || gameOver === true) {
    return
  }  
  let reply = "";
  let mood = "";
  
  if (round === 1) {
    reply = ROUND_1_ANSWER[answerNo]
    if (answerNo === 0) {
      mood = "shy";
    } else {
      mood = "awkward";
      wrongAnswer++
    }
  } else if (round === 2) {
    reply = ROUND_2_ANSWER[answerNo]
    if (answerNo === 0) {
      mood = "shy";
    } else {
      mood = "pouty"
      wrongAnswer++
    }
  } else if (round === 3) {
    reply = ROUND_3_ANSWER[answerNo]
    if (answerNo === 0) {
      mood = "ambitious";
    } else {
      mood = "pouty"
      wrongAnswer++
    }
  } else if (round === 4) {
    reply = ROUND_4_ANSWER[answerNo]
    if (answerNo === 0) {
      mood = "obsessed";
    } else {
      mood = "pouty"
      wrongAnswer++
    }
  } else if (round === 5) {
    reply = ROUND_5_ANSWER[answerNo]
    if (answerNo === 0) {
      mood = "ambitious";
    } else {
      mood = "pouty"
      wrongAnswer++
    }
  } else {
    reply = ROUND_6_ANSWER[answerNo]
    if (answerNo === 0) {
      mood = "obsessed";
    } else {
      mood = "insane"
      wrongAnswer++
    }
  }
  
  if (wrongAnswer === MAX_WRONG_ANSWER) {
    mood = "insane";
    gameOver = true;
  }
  
  health.textContent = `Wrong choices: ${wrongAnswer} / ${MAX_WRONG_ANSWER}`;
  choiceButtons.classList.add("hidden")
  moodChanger(mood)
  dialogueText.textContent = reply;
  round++
  waitingForClick = true;
}

function showEnding(title, message) {
  waitingForClick = false;
  endingTitle.textContent = title;
  endingMessage.textContent = message;
  messageContainer.classList.remove("hidden");
}

startButton.addEventListener("click", gameStart)
for (let i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", function() {
    ChosenAnswer(i);
  })
}

dialogueText.addEventListener("click", function() {
  if (waitingForClick === false) {
    return
  }
  if (gameOver === true) {
    showEnding("You failed. Reika has gone beserk!")
  } else if (round > TOTAL_ROUNDS) {
    moodChanger("obsessed")
    showEnding("Congrats! Reika is obsessed with you!")
  } else {
    displayRounds()
  }
})

restart.addEventListener("click", function() {
  moodChanger("default")
  gameScreen.classList.add("hidden")
  startScreen.classList.remove("hidden")
})

gameScreen.classList.add("hidden")
messageContainer.classList.add("hidden")
document.body.classList.add("mood-neutral")
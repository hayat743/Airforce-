const tests = [
  {
    title: "Test 1",
    questions: [
      { q: "What is 2 + 2?", options: ["3", "4", "5", "6"], answer: "4" },
      { q: "Capital of India?", options: ["Delhi", "Mumbai", "Chennai", "Kolkata"], answer: "Delhi" },
      { q: "5 x 6 = ?", options: ["30", "25", "35", "40"], answer: "30" },
      { q: "Water formula?", options: ["H2O", "CO2", "O2", "H2"], answer: "H2O" },
      { q: "Sun rises from?", options: ["East", "West", "North", "South"], answer: "East" },
      { q: "10 - 3 = ?", options: ["6", "7", "8", "5"], answer: "7" },
      { q: "Fastest land animal?", options: ["Tiger", "Cheetah", "Lion", "Elephant"], answer: "Cheetah" },
      { q: "5 + 9 = ?", options: ["14", "15", "13", "12"], answer: "14" },
      { q: "Largest planet?", options: ["Earth", "Jupiter", "Mars", "Venus"], answer: "Jupiter" },
      { q: "10 ÷ 2 = ?", options: ["2", "4", "5", "6"], answer: "5" }
    ]
  },
  {
    title: "Test 2",
    questions: [
      { q: "What is 3 + 5?", options: ["7", "8", "9", "6"], answer: "8" },
      { q: "Capital of USA?", options: ["New York", "Washington DC", "Boston", "Chicago"], answer: "Washington DC" },
      { q: "7 x 5 = ?", options: ["30", "35", "40", "25"], answer: "35" },
      { q: "Formula of CO2?", options: ["H2O", "CO2", "O2", "CH4"], answer: "CO2" },
      { q: "Moon orbits?", options: ["Sun", "Earth", "Mars", "Venus"], answer: "Earth" },
      { q: "15 - 6 = ?", options: ["9", "10", "8", "11"], answer: "9" },
      { q: "Fastest bird?", options: ["Eagle", "Falcon", "Sparrow", "Owl"], answer: "Falcon" },
      { q: "8 + 6 = ?", options: ["12", "14", "15", "13"], answer: "14" },
      { q: "Smallest planet?", options: ["Mercury", "Mars", "Venus", "Earth"], answer: "Mercury" },
      { q: "20 ÷ 4 = ?", options: ["4", "5", "6", "3"], answer: "5" }
    ]
  },
  {
    title: "Test 3",
    questions: [
      { q: "12 + 7 = ?", options: ["18", "19", "20", "21"], answer: "19" },
      { q: "Capital of UK?", options: ["London", "Manchester", "Liverpool", "Birmingham"], answer: "London" },
      { q: "6 x 7 = ?", options: ["42", "36", "40", "48"], answer: "42" },
      { q: "Formula of O2?", options: ["H2O", "CO2", "O2", "N2"], answer: "O2" },
      { q: "Earth shape?", options: ["Circle", "Sphere", "Cube", "Rectangle"], answer: "Sphere" },
      { q: "9 - 4 = ?", options: ["5", "6", "4", "7"], answer: "5" },
      { q: "Fastest aquatic animal?", options: ["Shark", "Sailfish", "Dolphin", "Tuna"], answer: "Sailfish" },
      { q: "11 + 8 = ?", options: ["19", "18", "20", "17"], answer: "19" },
      { q: "Largest ocean?", options: ["Atlantic", "Pacific", "Indian", "Arctic"], answer: "Pacific" },
      { q: "30 ÷ 5 = ?", options: ["5", "6", "7", "8"], answer: "6" }
    ]
  },
  {
    title: "Test 4",
    questions: [
      { q: "5 + 7 = ?", options: ["11", "12", "13", "14"], answer: "12" },
      { q: "Capital of France?", options: ["Paris", "London", "Berlin", "Rome"], answer: "Paris" },
      { q: "9 x 3 = ?", options: ["27", "26", "28", "25"], answer: "27" },
      { q: "Formula of NaCl?", options: ["H2O", "NaCl", "CO2", "O2"], answer: "NaCl" },
      { q: "Moon distance approx?", options: ["384,400 km", "300,000 km", "500,000 km", "400,000 km"], answer: "384,400 km" },
      { q: "14 - 5 = ?", options: ["8", "9", "10", "11"], answer: "9" },
      { q: "Fastest insect?", options: ["Dragonfly", "Beetle", "Butterfly", "Mosquito"], answer: "Dragonfly" },
      { q: "7 + 6 = ?", options: ["12", "13", "14", "11"], answer: "13" },
      { q: "Highest mountain?", options: ["K2", "Kangchenjunga", "Everest", "Makalu"], answer: "Everest" },
      { q: "16 ÷ 4 = ?", options: ["3", "4", "5", "6"], answer: "4" }
    ]
  },
  {
    title: "Test 5",
    questions: [
      { q: "3 + 9 = ?", options: ["11", "12", "13", "10"], answer: "12" },
      { q: "Capital of Japan?", options: ["Tokyo", "Osaka", "Kyoto", "Nagoya"], answer: "Tokyo" },
      { q: "8 x 6 = ?", options: ["46", "48", "50", "52"], answer: "48" },
      { q: "Formula of CH4?", options: ["CH4", "CO2", "H2O", "C2H6"], answer: "CH4" },
      { q: "Planet closest to Sun?", options: ["Venus", "Earth", "Mercury", "Mars"], answer: "Mercury" },
      { q: "11 - 7 = ?", options: ["3", "4", "5", "6"], answer: "4" },
      { q: "Fastest mammal?", options: ["Cheetah", "Lion", "Tiger", "Leopard"], answer: "Cheetah" },
      { q: "9 + 8 = ?", options: ["16", "17", "18", "15"], answer: "17" },
      { q: "Largest desert?", options: ["Sahara", "Gobi", "Kalahari", "Thar"], answer: "Sahara" },
      { q: "36 ÷ 6 = ?", options: ["5", "6", "7", "8"], answer: "6" }
    ]
  }
];

let currentTest = [];
let currentIndex = 0;
let score = 0;

const testSection = document.getElementById("test-selection");
const quizSection = document.getElementById("quiz-section");
const resultSection = document.getElementById("result-section");
const questionContainer = document.getElementById("question-container");
const quizTitle = document.getElementById("quiz-title");
const scoreText = document.getElementById("score");

function startTest(index) {
  currentTest = tests[index].questions;
  quizTitle.textContent = tests[index].title;
  currentIndex = 0;
  score = 0;
  testSection.classList.add("hidden");
  quizSection.classList.remove("hidden");
  resultSection.classList.add("hidden");
  showQuestion();
}

function showQuestion() {
  const q = currentTest[currentIndex];
  questionContainer.innerHTML = `<div class="question">${q.q}</div>`;
  const optionsDiv = document.createElement("div");
  optionsDiv.classList.add("options");
  q.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.onclick = () => selectOption(opt);
    optionsDiv.appendChild(btn);
  });
  questionContainer.appendChild(optionsDiv);
}

function selectOption(selected) {
  if(selected === currentTest[currentIndex].answer){
    score++;
  }
  nextQuestion();
}

function nextQuestion() {
  currentIndex++;
  if(currentIndex < currentTest.length){
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  quizSection.classList.add("hidden");
  resultSection.classList.remove("hidden");
  scoreText.textContent = `You scored ${score} out of ${currentTest.length}`;
}

function restart() {
  testSection.classList.remove("hidden");
  quizSection.classList.add("hidden");
  resultSection.classList.add("hidden");
}
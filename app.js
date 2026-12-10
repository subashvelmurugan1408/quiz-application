// The supplied three-question array from the starter pack.
const questions = [
  {
    text: 'Which tag is a heading?',
    choices: ['h1', 'p', 'div'],
    answer: 0
  },
  {
    text: 'Which language styles a page?',
    choices: ['CSS', 'SQL', 'C++'],
    answer: 0
  },
  {
    text: 'How many days in a week?',
    choices: ['5', '7', '9'],
    answer: 1
  }
];

let index = 0;
let score = 0;
let answered = false;

const questionElement = document.getElementById('question');
const answersElement = document.getElementById('answers');
const feedbackElement = document.getElementById('feedback');
const nextButton = document.getElementById('next');
const progressElement = document.getElementById('progress');
const scoreLiveElement = document.getElementById('score-live');
const progressFill = document.getElementById('progress-fill');
const quizSection = document.getElementById('quiz');
const resultSection = document.getElementById('result');

function render() {
  const currentQuestion = questions[index];

  questionElement.textContent = currentQuestion.text;
  feedbackElement.textContent = '';
  feedbackElement.className = 'feedback';
  answersElement.replaceChildren();
  answered = false;

  progressElement.textContent = `Question ${index + 1} of ${questions.length}`;
  scoreLiveElement.textContent = `Score: ${score}`;
  progressFill.style.width = `${(index / questions.length) * 100}%`;
  nextButton.disabled = true;

  currentQuestion.choices.forEach((choice, choiceIndex) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer-button';
    button.textContent = choice;

    button.addEventListener('click', () => checkAnswer(choiceIndex, button));
    answersElement.appendChild(button);
  });
}

function checkAnswer(selectedIndex, selectedButton) {
  // A question can only be answered once.
  if (answered) return;

  answered = true;
  const correctIndex = questions[index].answer;
  const answerButtons = answersElement.querySelectorAll('button');

  answerButtons.forEach((button, buttonIndex) => {
    button.disabled = true;
    if (buttonIndex === correctIndex) {
      button.classList.add('correct');
    }
  });

  if (selectedIndex === correctIndex) {
    score += 1;
    feedbackElement.textContent = 'Correct! Well done.';
    feedbackElement.classList.add('good');
  } else {
    selectedButton.classList.add('incorrect');
    feedbackElement.textContent = `Incorrect. The correct answer is ${questions[index].choices[correctIndex]}.`;
    feedbackElement.classList.add('bad');
  }

  scoreLiveElement.textContent = `Score: ${score}`;
  nextButton.disabled = false;
  nextButton.textContent = index === questions.length - 1 ? 'See my score' : 'Next question';
}

nextButton.addEventListener('click', () => {
  // Do not allow the learner to skip a question.
  if (!answered) {
    feedbackElement.textContent = 'Please select an answer first.';
    feedbackElement.classList.add('bad');
    return;
  }

  index += 1;

  if (index < questions.length) {
    render();
  } else {
    showResult();
  }
});

function showResult() {
  quizSection.hidden = true;
  resultSection.hidden = false;
  progressFill.style.width = '100%';

  document.getElementById('final-score').textContent = `${score} / ${questions.length}`;

  const resultMessage = document.getElementById('result-message');
  if (score === questions.length) {
    resultMessage.textContent = 'Perfect score! You got every question right.';
  } else if (score === 0) {
    resultMessage.textContent = 'Good try. Review the answers and give it another go.';
  } else {
    resultMessage.textContent = 'Nice effort. Try again to improve your score.';
  }
}

document.getElementById('restart').addEventListener('click', () => {
  index = 0;
  score = 0;
  answered = false;
  resultSection.hidden = true;
  quizSection.hidden = false;
  nextButton.textContent = 'Next question';
  render();
});

render();

const wordElement = document.getElementById('word');
const nextButton = document.getElementById('next-word');

let words = [];
let currentWord = null;

async function loadWords() {
  try {
    const response = await fetch('words.json');
    if (!response.ok) {
      throw new Error(`Kunne ikke hente JSON: ${response.status}`);
    }

    const payload = await response.json();
    const rawWords = payload && Array.isArray(payload.words) ? payload.words : [];
    words = rawWords
      .filter((word) => typeof word === 'string')
      .map((word) => word.trim())
      .filter((word) => word.length > 0);

    if (words.length === 0) {
      wordElement.textContent = 'Ingen ord fundet';
      return;
    }

    showRandomWord();
  } catch (error) {
    console.error(error);
    wordElement.textContent = 'Kunne ikke indlæse ord';
  }
}

function showRandomWord() {
  if (words.length === 0) {
    return;
  }

  if (words.length === 1) {
    currentWord = words[0];
    wordElement.textContent = currentWord;
    return;
  }

  const availableWords = words.filter((word) => word !== currentWord);
  const nextWord = availableWords[Math.floor(Math.random() * availableWords.length)];
  currentWord = nextWord;
  wordElement.textContent = currentWord;
}

nextButton.addEventListener('click', showRandomWord);

loadWords();

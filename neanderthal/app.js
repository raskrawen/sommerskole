var wordElement = document.getElementById('word');
var nextButton = document.getElementById('next-word');
var wordsUrl = 'words.json?v=20260802';

var words = [];
var currentWord = null;

function sanitizeWords(rawWords) {
  var result = [];
  var i;

  for (i = 0; i < rawWords.length; i += 1) {
    if (typeof rawWords[i] === 'string') {
      var trimmed = rawWords[i].trim();
      if (trimmed.length > 0) {
        result.push(trimmed);
      }
    }
  }

  return result;
}

function onWordsLoaded(payload) {
  var rawWords = payload && Array.isArray(payload.words) ? payload.words : [];
  words = sanitizeWords(rawWords);

  if (words.length === 0) {
    wordElement.textContent = 'Ingen ord fundet';
    return;
  }

  showRandomWord();
}

function onWordsLoadError(error) {
  console.error(error);
  wordElement.textContent = 'Kunne ikke indlæse ord';
}

function loadWords() {
  if (typeof fetch === 'function' && typeof Promise === 'function') {
    fetch(wordsUrl)
      .then(function(response) {
        if (!response.ok) {
          throw new Error('Kunne ikke hente JSON: ' + response.status);
        }
        return response.json();
      })
      .then(onWordsLoaded)
      .catch(onWordsLoadError);
    return;
  }

  var request = new XMLHttpRequest();
  request.open('GET', wordsUrl, true);
  request.onreadystatechange = function() {
    if (request.readyState !== 4) {
      return;
    }

    if (request.status >= 200 && request.status < 300) {
      try {
        var payload = JSON.parse(request.responseText);
        onWordsLoaded(payload);
      } catch (error) {
        onWordsLoadError(error);
      }
    } else {
      onWordsLoadError(new Error('Kunne ikke hente JSON: ' + request.status));
    }
  };
  request.send();
}

function showRandomWord() {
  var i;
  var availableWords = [];
  var nextWord;

  if (words.length === 0) {
    return;
  }

  if (words.length === 1) {
    currentWord = words[0];
    wordElement.textContent = currentWord;
    return;
  }

  for (i = 0; i < words.length; i += 1) {
    if (words[i] !== currentWord) {
      availableWords.push(words[i]);
    }
  }

  nextWord = availableWords[Math.floor(Math.random() * availableWords.length)];
  currentWord = nextWord;
  wordElement.textContent = currentWord;
}

nextButton.addEventListener('click', showRandomWord);

loadWords();

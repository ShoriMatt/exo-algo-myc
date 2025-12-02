function analyserChaine(input) {
  const result = {};

  const decompressed = decompresser(input);

  const freq = compterFrequences(decompressed);

  const mostFrequent = trouverPlusFrequentes(freq);

  let uniqueLetters = 0;
  for (const key in freq) {
    uniqueLetters++;
  }

  result.decompressed = decompressed;
  result.mostFrequent = mostFrequent;
  result.uniqueLetters = uniqueLetters;

  return result;
}

function decompresser(str) {
  let output = "";
  let currentLetter = "";
  let currentNumber = "";

  for (let i = 0; i < str.length; i++) {
    const char = str[i];

    if (isNaN(char)) {
      if (currentLetter && currentNumber) {
        output += currentLetter.repeat(Number(currentNumber));
      }
      currentLetter = char;
      currentNumber = "";
    } else {
      currentNumber += char;
    }
  }

  if (currentLetter && currentNumber) {
    output += currentLetter.repeat(Number(currentNumber));
  }

  return output;
}

function compterFrequences(text) {
  const freq = {};

  for (let i = 0; i < text.length; i++) {
    const letter = text[i];
    freq[letter] = (freq[letter] || 0) + 1;
  }

  return freq;
}

function trouverPlusFrequentes(freq) {
  let maxCount = 0;
  let resultat = "";

  for (const lettre in freq) {
    if (freq[lettre] > maxCount) {
      maxCount = freq[lettre];
    }
  }

  for (const lettre in freq) {
    if (freq[lettre] === maxCount) {
      resultat += lettre;
    }
  }

  return resultat.length === 1 ? resultat : resultat.split("");
}

const input = "a3b2c4a1";
const resultat = analyserChaine(input);

console.log(JSON.stringify(resultat, null, 2));

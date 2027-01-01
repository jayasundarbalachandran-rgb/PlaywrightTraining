// Find the last word, allowing for extra spaces and tabs.
function getLastWord(sentence) {
    const words = sentence.trim().split(/\s+/);
    const lastWordIndex = words.length - 1;
    return words[lastWordIndex];
}

// Compare the letters of two words, ignoring case.
function isAnagram(firstWord, secondWord) {
    if (firstWord.length !== secondWord.length) {
        return false;
    }

    const firstSorted = firstWord.toLowerCase().split('').sort().join('');
    const secondSorted = secondWord.toLowerCase().split('').sort().join('');
    return firstSorted === secondSorted;
}

console.log(getLastWord('  Learn   browser testing  ')); // testing
console.log(isAnagram('Earth', 'heart'));                // true
console.log(isAnagram('apple', 'grape'));                // false, same length
console.log(isAnagram('sun', 'moon'));                   // false, different lengths

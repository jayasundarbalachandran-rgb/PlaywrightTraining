// Check whether a word reads the same backwards, ignoring case.
function isPalindrome(word) {
    const normalized = word.toLowerCase();
    const reversedWord = normalized.split('').reverse().join('');
    return normalized === reversedWord;
}

console.log(isPalindrome('Level'));      // true
console.log(isPalindrome('Automation')); // false

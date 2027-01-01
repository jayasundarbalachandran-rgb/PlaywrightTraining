// Walk through the characters backwards without printing inside the loop.
function reverseString(text) {
    const characters = Array.from(text);
    let reversed = '';
    for (let i = characters.length - 1; i >= 0; i--) {
        reversed += characters[i];
    }
    return reversed;
}

function isPalindrome(word) {
    const lowerCaseWord = word.toLowerCase();
    return lowerCaseWord === reverseString(lowerCaseWord);
}

if (require.main === module) {
    console.log('Reversed word:', reverseString('lantern'));
    for (const word of ['Kayak', 'Rotor', 'CIVIC', 'Meadow']) {
        console.log(word, isPalindrome(word));
    }
}

module.exports = { reverseString, isPalindrome };

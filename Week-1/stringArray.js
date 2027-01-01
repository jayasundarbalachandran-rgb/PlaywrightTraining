// Ignore surrounding whitespace and split at runs of spaces or tabs.
function getLastWord(sentence) {
    const words = sentence.trim().split(/\s+/);
    return words[words.length - 1];
}

if (require.main === module) {
    const captions = ['Wildlife near the riverbank', '  Follow   the northern   lights  '];
    for (const caption of captions) {
        const lastWord = getLastWord(caption);
        console.log(lastWord, lastWord.length);
    }
}

module.exports = { getLastWord };

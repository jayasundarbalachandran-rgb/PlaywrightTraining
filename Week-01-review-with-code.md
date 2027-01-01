# Week 01 — JavaScript exercises

The [original assignment](https://github.com/pavnirma/My-Assignments/tree/1959a34) received a **Good** rating for its callback, loops and string handling. These revised exercises use new sample data throughout. They address three issues that were easy to miss with the original inputs.

- The callback supplied a browser name while its label promised a version. Both the function and the output now describe a name.
- The palindrome comparison treated uppercase and lowercase letters differently. Normalizing once lets a word like `Kayak` pass. The reversal helper returns a value without printing extra lines.
- The default array sort compares numbers as text. A numeric comparator puts `105` after `64` in the revised example.

The examples also distinguish the lengths returned by `push()` and `unshift()` from the items returned by `pop()` and `shift()`. Variables use camelCase and stay constant unless they need reassignment.

## Run the examples

From the repository root, use Node.js to run one file at a time. No package installation is needed.

```sh
node Week-1/callBack.js
node Week-1/stringRev.js
node Week-1/sumOfArray.js
node Week-1/stringArray.js
node Week-1/arrayMethods.js
```

## Check the results

Run the [seven automated checks](Week-1/checks.cjs) with the built-in Node.js test runner.

```sh
node --test Week-1/checks.cjs
```

All seven checks passed with Node.js 24.14.0. They run every example and cover mixed case, irregular spacing, empty input, negative numbers, numeric ordering and the callback delay. The browser name is simulated, so the callback needs no installed browser.

## Worked examples

### Asynchronous callback · [`callBack.js`](Week-1/callBack.js)

The callback displays `Browser name: Safari` after a short delay.

```js
// Simulate looking up a browser name after a short delay.
function getBrowserName(callback) {
    const browserName = 'Safari';
    setTimeout(() => callback(browserName), 100);
}

function displayBrowserName(browserName) {
    console.log('Browser name:', browserName);
}

if (require.main === module) {
    getBrowserName(displayBrowserName);
}

module.exports = { getBrowserName };
```

### Reversing a word and checking palindromes · [`stringRev.js`](Week-1/stringRev.js)

Reversing `lantern` gives `nretnal`. The words `Kayak`, `Rotor` and `CIVIC` pass the palindrome check. `Meadow` fails it.

```js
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
```

### Adding daily distances · [`sumOfArray.js`](Week-1/sumOfArray.js)

The six daily distances add up to **78 km**. An empty array returns zero.

```js
// Add the distances walked on each day of a trip.
function sumOfArray(numbers) {
    let sum = 0;
    for (let i = 0; i < numbers.length; i++) {
        sum += numbers[i];
    }
    return sum;
}

if (require.main === module) {
    const dailyDistances = [12, 7, 18, 4, 26, 11];
    console.log('Total distance in km:', sumOfArray(dailyDistances));
}

module.exports = { sumOfArray };
```

### Finding the last word · [`stringArray.js`](Week-1/stringArray.js)

The captions end in `riverbank` (9 letters) and `lights` (6 letters). Extra spaces around the second caption do not change the result.

```js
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
```

### Working with stops and travel times · [`arrayMethods.js`](Week-1/arrayMethods.js)

The route ends up as `Bath -> York -> Leeds -> Durham`. Sorted travel times are `3, 7, 16, 42, 64, 105` minutes.

```js
// Build a route and inspect the return value of each array method.
const stops = ['Dover', 'York', 'Leeds'];
console.log('Initial stop count:', stops.length);

// push() and unshift() return the new length.
const lengthAfterPush = stops.push('Durham', 'Hull');
console.log('Count after adding two stops:', lengthAfterPush);

// pop() and shift() return the stop they remove.
const removedLastStop = stops.pop();
const removedFirstStop = stops.shift();
console.log('Removed last stop:', removedLastStop);
console.log('Removed first stop:', removedFirstStop);

const newLength = stops.unshift('Bath');
console.log('Count after adding Bath:', newLength);
console.log('Stops in York:', stops.includes('York'));
console.log('Stops in Bristol:', stops.includes('Bristol'));
console.log('Stops:', stops.join());
console.log('Route:', stops.join(' -> '));

const guideTitle = 'River Trail Guide';
console.log('Position of T:', guideTitle.indexOf('T', 3));
console.log('Reversed trail:', 'trail'.split('').reverse().join(''));

// Compare numbers by value so 105 comes after 64.
const travelTimes = [42, 7, 105, 16, 3, 64];
travelTimes.sort((a, b) => a - b);
console.log('Minutes in ascending order:', travelTimes.join(', '));
```

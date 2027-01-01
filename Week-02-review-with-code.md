# Auxilia V — Week 02 review and revised examples

The findings below refer to the original assignment. The revised examples use new sample text and check the [Playwright](https://playwright.dev/) and [Selenium](https://www.selenium.dev/) homepages.

- Link: https://github.com/Auxilia19948/Testleaf_Playwright_Week-2
- Commit reviewed: 942dc66
- [Day 1 examples](Week-2_Day-1/) and [Day 2 browser tests](Week-2_Day-2/Playwright_Selenium.spec.ts)
- Reviewed: 30/12/2026, 10:36:41 IST

---

## Summary
The original submission covers strings, arrays, a callback, and two Playwright tests that print page titles in Edge and WebKit. The console output is clear. The main issues are an empty `unshift()` call, a leftover `test.only`, and missing title assertions.

## Functionality
**Working well**
- `Strings.js`: the palindrome check is correct and handles upper/lower case.
- `Strings_Home_Assignment.js`: using `trim()` before `split(" ")` finds the last word correctly.
- `Home_Assignment_CallBack.js`: you pass the function and call it later, which is exactly how a callback works.
- `Home_Assignment_Array_sum.js`: the total is correct (150).
- The Playwright actions are properly awaited, with no hard-coded waits.

**To fix**
- **`Array_Home_Assignment.js`**: `arr.unshift()` has no value, so nothing is added. It also returns the array's new **length**, not the added element, so your output shows `Unshifted Number: 6`.
- **Original browser tests**
  - `test.only` prevents the Edge test from running.
  - Neither test has an `expect`, so a wrong page title would still pass.
  - The browsers are never closed explicitly.
- In **`Strings_Home_Assignment.js`**, the original inputs had different lengths, so the sorting logic never ran. Try `Earth` and `heart` for a match, `apple` and `grape` for a same-length mismatch, and `sun` and `moon` for an early return.

## Comments
- The comments in `Array_Home_Assignment.js` are helpful, especially the note that `indexOf()` returns -1 when a value isn't found.
- `Strings.js` and `Home_Assignment_Array_sum.js` would benefit from a one-line description at the top.
- Watch for small typos in the printed text: `opertion` → `operation`, `convertions` → `conversion`.

## Formatting
- Indentation is mostly consistent and readable.
- Spacing varies, for example `sum+=arr[i]` could be `sum += arr[i]`.
- Remove the extra blank lines at the end of `Home_Assignment_CallBack.js`.
- VS Code's **Format Document** (`Shift+Alt+F`) will fix most spacing for you.

## Naming conventions
- `isAnagram`, `poppedNumber` and `checkBrowserVersion` are clear, descriptive names.
- JavaScript normally uses camelCase: `rev_word` → `reversedWord`, `words_index` → `lastWordIndex`.
- `wor1`, `ip` and `numb` are unclear. In the callback file, `numb` actually holds a browser name, so `browserName` fits better.
- The spec file name mentions `LoginNew`, but there is no login test in it.

## Best practices
- Declare every variable. `i` in `for(i=0 ; ...)`, `wor1` and `wor2` have no `let` or `const`, so they become accidental globals.
- Use `const` for values that don't change, such as `browser`, `context` and `page`.
- Let `isAnagram` accept plain strings, do the `split("")` inside, and return `true` or `false`. This makes it easier to reuse.
- `page.goto()` already waits for the page's `load` event by default, so the `waitForLoadState('domcontentloaded')` calls aren't needed.
- Launching browsers manually is good for learning. For everyday tests, Playwright's built-in `page` fixture handles setup and cleanup for you.

## Recommendations
1. **Remove `test.only` and add an assertion** so both tests run and check something:
   ```ts
   import { test, expect } from '@playwright/test'

   test("Check the Selenium homepage title", async ({ page }) => {
       await page.goto('https://www.selenium.dev/')
       await expect(page).toHaveTitle(/selenium/i)
   })
   ```
   With the `page` fixture, choose Edge or WebKit through `projects` in `playwright.config.ts`. If you keep the manual launch, finish with `await browser1.close()`.

2. **Pass a value to `unshift()`**:
   ```js
   const newLength = arr.unshift(5)
   console.log(`New length: ${newLength}, Array: ${arr}`)
   ```

3. **Declare all your variables**:
   ```js
   for (let i = 0; i < arr.length; i++) {
       sum += arr[i]
   }
   ```

## Overall
Overall: Needs work

You have a good grasp of the basics, Auxilia, and these are small fixes, so keep going!

---

## Worked examples for the six reviewed files

The six examples below demonstrate the fixes using sample inputs. The original source files may include other exercises.

### Running the examples

From the extracted folder, run each JavaScript file separately with Node.js. For example, to check the array sum, run the following command.

```sh
node Week-2_Day-1/Home_Assignment_Array_sum.js
```

The browser tests require Microsoft Edge, Playwright with WebKit, and internet access to both sites. If you need to set up Playwright in this folder, run the first two commands before running the tests.

```sh
npm install --save-dev @playwright/test
npx playwright install webkit
npx playwright test Week-2_Day-2/Playwright_Selenium.spec.ts
```

Each test checks that the title contains the site name and closes the browser even if the assertion fails.

### `Week-2_Day-1/Array_Home_Assignment.js`

The inserted number is 5 and the new length is 7. Read the first element with `arr[0]`.

```js
// Add a value at the beginning and distinguish it from the new length.
const arr = [10, 20, 30, 40, 50, 60];
const newLength = arr.unshift(5);

console.log('First element:', arr[0]);     // 5
console.log('New length:', newLength);      // 7
console.log('Array:', arr.join(', '));      // 5, 10, 20, 30, 40, 50, 60
```

### `Week-2_Day-1/Home_Assignment_Array_sum.js`

The loop declares its own index and the five sample numbers add up to 150.

```js
// Sum the values using a loop-local index.
const arr = [10, 20, 30, 40, 50];
let sum = 0;

for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
}

console.log('Total:', sum); // 150
```

### `Week-2_Day-1/Strings_Home_Assignment.js`

The first two anagram cases exercise the sorting logic. The last case checks the early return for different lengths.

```js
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
```

### `Week-2_Day-1/Strings.js`

These cases demonstrate the case-insensitive palindrome check.

```js
// Check whether a word reads the same backwards, ignoring case.
function isPalindrome(word) {
    const normalized = word.toLowerCase();
    const reversedWord = normalized.split('').reverse().join('');
    return normalized === reversedWord;
}

console.log(isPalindrome('Level'));      // true
console.log(isPalindrome('Automation')); // false
```

### `Week-2_Day-1/Home_Assignment_CallBack.js`

The parameter name `browserName` describes the value passed to the callback.

```js
// Pass a browser name to the supplied callback.
function selectBrowser(browserName, callback) {
    callback(browserName);
}

function printBrowserName(browserName) {
    console.log('Selected browser:', browserName);
}

selectBrowser('Firefox', printBrowserName); // Selected browser: Firefox
```

### `Week-2_Day-2/Playwright_Selenium.spec.ts`

Microsoft Edge opens [Playwright](https://playwright.dev/). WebKit opens [Selenium](https://www.selenium.dev/).

```ts
import { test, expect, chromium, webkit } from '@playwright/test';

test('Playwright homepage title in Microsoft Edge', async () => {
    const browser = await chromium.launch({ channel: 'msedge' });
    try {
        const page = await browser.newPage();
        await page.goto('https://playwright.dev/');
        await expect(page).toHaveTitle(/playwright/i);
        console.log('Playwright title:', await page.title());
    } finally {
        await browser.close();
    }
});

test('Selenium homepage title in WebKit', async () => {
    const browser = await webkit.launch();
    try {
        const page = await browser.newPage();
        await page.goto('https://www.selenium.dev/');
        await expect(page).toHaveTitle(/selenium/i);
        console.log('Selenium title:', await page.title());
    } finally {
        await browser.close();
    }
});
```

// Run from the repository root with: node --test Week-1/checks.cjs
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const path = require('node:path');
const { getBrowserName } = require('./callBack.js');
const { reverseString, isPalindrome } = require('./stringRev.js');
const { getLastWord } = require('./stringArray.js');
const { sumOfArray } = require('./sumOfArray.js');

function runExample(file) {
    const script = path.join(__dirname, file);
    const output = execFileSync(process.execPath, [script], {
        encoding: 'utf8',
        timeout: 5000,
    });
    return output.trimEnd().split(/\r?\n/);
}

test('the callback returns a browser name asynchronously', { timeout: 3000 }, async () => {
    let synchronous = true;
    const result = new Promise((resolve) => {
        getBrowserName((name) => resolve({ name, synchronous }));
    });
    synchronous = false;
    assert.deepEqual(await result, { name: 'Safari', synchronous: false });
});

test('the callback example labels the browser correctly', () => {
    assert.deepEqual(runExample('callBack.js'), ['Browser name: Safari']);
});

test('reversal handles empty text, a single letter and an ordinary word', () => {
    assert.equal(reverseString(''), '');
    assert.equal(reverseString('q'), 'q');
    assert.equal(reverseString('lantern'), 'nretnal');
});

test('palindromes ignore letter case and reject nonmatching words', () => {
    assert.equal(isPalindrome('RaDaR'), true);
    assert.equal(isPalindrome('ocean'), false);
    assert.deepEqual(runExample('stringRev.js'), [
        'Reversed word: nretnal', 'Kayak true', 'Rotor true', 'CIVIC true', 'Meadow false',
    ]);
});

test('the sum handles the trip, an empty list and negative values', () => {
    assert.deepEqual(runExample('sumOfArray.js'), ['Total distance in km: 78']);
    assert.equal(sumOfArray([]), 0);
    assert.equal(sumOfArray([14, -6, 2]), 10);
});

test('last words and lengths survive irregular spacing', () => {
    assert.deepEqual(runExample('stringArray.js'), ['riverbank 9', 'lights 6']);
    assert.equal(getLastWord('  quiet\t harbor  '), 'harbor');
    assert.equal(getLastWord('summit'), 'summit');
    assert.equal(getLastWord('  \t '), '');
});

test('array methods return the expected counts, items, route and numeric order', () => {
    assert.deepEqual(runExample('arrayMethods.js'), [
        'Initial stop count: 3',
        'Count after adding two stops: 5',
        'Removed last stop: Hull',
        'Removed first stop: Dover',
        'Count after adding Bath: 4',
        'Stops in York: true',
        'Stops in Bristol: false',
        'Stops: Bath,York,Leeds,Durham',
        'Route: Bath -> York -> Leeds -> Durham',
        'Position of T: 6',
        'Reversed trail: liart',
        'Minutes in ascending order: 3, 7, 16, 42, 64, 105',
    ]);
});

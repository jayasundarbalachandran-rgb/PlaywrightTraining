// Add a value at the beginning and distinguish it from the new length.
const arr = [10, 20, 30, 40, 50, 60];
const newLength = arr.unshift(5);

console.log('First element:', arr[0]);     // 5
console.log('New length:', newLength);      // 7
console.log('Array:', arr.join(', '));      // 5, 10, 20, 30, 40, 50, 60

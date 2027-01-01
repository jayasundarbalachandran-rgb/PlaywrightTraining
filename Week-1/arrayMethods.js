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

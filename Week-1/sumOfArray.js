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

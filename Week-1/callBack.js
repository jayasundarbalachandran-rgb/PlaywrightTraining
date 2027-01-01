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

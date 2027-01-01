// Pass a browser name to the supplied callback.
function selectBrowser(browserName, callback) {
    callback(browserName);
}

function printBrowserName(browserName) {
    console.log('Selected browser:', browserName);
}

selectBrowser('Firefox', printBrowserName); // Selected browser: Firefox

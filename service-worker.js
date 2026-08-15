chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'getApiKey') {
        chrome.storage.local.get(['openaiKey'], (result) => {
            sendResponse({ apiKey: result.openaiKey });
        });
        return true;
    }
});
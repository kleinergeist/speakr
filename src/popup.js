document.addEventListener('DOMContentLoaded', () => {
    chrome.storage.local.get(['openaiKey'], (result) => {
        if (result.openaiKey) {
            document.getElementById('apiKey').value = result.openaiKey;
        }
    });
});

document.getElementById('save').addEventListener('click', () => {
    const apiKey = document.getElementById('apiKey').value;
    
    if (!apiKey) {
        document.getElementById('status').textContent = 'Please enter API key';
        return;
    }
    
    chrome.storage.local.set({ openaiKey: apiKey }, () => {
        document.getElementById('status').textContent = 'Saved!';
        setTimeout(() => {
            document.getElementById('status').textContent = '';
        }, 2000);
    });
});
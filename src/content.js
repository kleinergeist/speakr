console.log("Extension loaded!");

let audioCache = {};
let currentText = '';

const init = () => {
    console.log("Init called");
    setTimeout(() => {
        console.log("Timeout executed");
        const section = document.querySelector('main section');
        console.log("Section found:", section);
        
        if (section) {
            console.log("Section children:", section.children);
            console.log("Child 3:", section.children[3]);
        }
        
        if (section && section.children[3]) {
            const toolbarDiv = section.children[3];
            console.log("Adding button to:", toolbarDiv);
            addButton(toolbarDiv);
        } else {
            console.log("Toolbar not found");
        }
    }, 1000);
};

const getLessonText = () => {
    const section = document.querySelector('main section');
    if (section && section.children[1]) {
        const textDiv = section.children[1].querySelector('div > span');
        if (textDiv && textDiv.parentElement) {
            return textDiv.parentElement.innerText.trim();
        }
    }
    return "No text found";
};

const addButton = (parent) => {
    const button = document.createElement("button");
    button.title = "Play audio";

    const icon = document.createElement("img");
    icon.src = chrome.runtime.getURL("assets/icon-2.png");
    icon.alt = "Play audio";
    icon.style.width = "15px";
    icon.style.height = "15px";
    button.appendChild(icon);
    
    const existingButton = parent.querySelector('button');
    if (existingButton) {
        button.className = existingButton.className;
    }
    
    button.addEventListener("click", async () => {
        chrome.runtime.sendMessage({ action: 'getApiKey' }, async (response) => {
            console.log("API Key received:", response.apiKey ? "YES" : "NO");
            
            if (!response || !response.apiKey) {
                alert('Please set your OpenAI API key in the extension popup');
                return;
            }
            
            const lessonText = getLessonText();
            console.log("Text:", lessonText);
            
            await playAudio(lessonText, response.apiKey);
        });
    });
    
    parent.insertBefore(button, parent.firstChild);
};

const playAudio = async (text, apiKey) => {
    try {
        // Check cache first
        if (audioCache[text]) {
            console.log("Playing cached audio...");
            const audio = new Audio(audioCache[text]);
            await audio.play();
            return;
        }
        
        console.log("Calling OpenAI TTS...");
        const response = await fetch('https://api.openai.com/v1/audio/speech', {        
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: "gpt-4o-mini-tts",
                input: text,
                voice: "alloy"
            })
        });

        if (!response.ok) {
            throw new Error(`API error! status: ${response.status}`);
        }

        const audioBlob = await response.blob();
        const audioUrl = URL.createObjectURL(audioBlob);
        
        // Cache it
        audioCache[text] = audioUrl;
        currentText = text;
        
        const audio = new Audio(audioUrl);
        await audio.play();
        console.log("Audio played and cached");
        
    } catch (error) {
        console.error("Error playing audio:", error);
        alert('Error playing audio: ' + error.message);
    }
};

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
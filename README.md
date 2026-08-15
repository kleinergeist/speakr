Speakr - Voice Over for Typing Practice

Hi there!

## The Why

I built this small project a while back to practice making Chrome extensions. It was a custom tool for my mother, who was trying to learn touch typing on keybr. She was taking MBA lectures and needed to type directly from spoken audio rather than reading text off a screen.
## The Who

It is for anyone who wants to learn to touch-type using keybr but do it after a voice.

## The How

This extension adds a tiny icon nested in the keybr controls that lets you create a voice-over for the text.

## Disclaimer

This is a very early draft, and there are known issues, such as but not limited to:
- [ ] the audio loads quite long
- [ ] when loaded, the audio doesn't stop
- [ ] thus, the audio may get multiplied if the button is pressed a few times in a row, creating an echo effect
- [ ] any changes to the webpage make the audio button disappear 

All of these are subjects for future improvements.

## How to use

1. Download the repository.
2. Go to chrome://extensions, turn on Developer mode, and click "Load unpacked". Pick the repo folder.
3. Click the extension icon and paste in your own OpenAI API key.
4. Open a lesson on keybr, and there should be a button waiting for you.
5. I recommend uploading your own text on Keybr in the settings. That way you can learn with the relevant (or more fun) vocabulary :)

You'll need your own OpenAI API key for this.

## Privacy

The extension uses your OpenAI API key to send text to the OpenAI server. Your key stays on your machine, nothing goes through me.

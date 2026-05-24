# Cheese! Photo Booth

A fun, browser-based photo booth that captures photos using voice commands. Just say "Cheese!" to take a hands-free selfie.

## Features

- **Live Camera Feed**: Real-time video display from your webcam
- **Voice-Activated Capture**: Uses speech recognition to trigger photo capture when you say "cheese"
- **Instant Snapshot**: Captures and displays the photo immediately upon voice command
- **Responsive Design**: Works on desktop and mobile devices with Tailwind CSS styling
- **Simple Interface**: Easy-to-use, minimal design with warm earth tones

## Tech Stack

- **HTML5** - Page structure
- **Vanilla JavaScript** - Core functionality
- **Tailwind CSS v4.3.0** - Styling and responsive design
- **Web Speech API** - Speech recognition
- **MediaDevices API** - Camera access

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd cheese
```

2. Install dependencies:
```bash
npm install
```

3. Build Tailwind CSS (if needed):
```bash
npx @tailwindcss/cli -i src/input.css -o src/output.css
```

## Usage

1. Open `index.html` in a modern web browser (Chrome, Edge, or Safari)
2. Grant camera permissions when prompted
3. Click the "Click to speak" button
4. Say "Cheese!" into your microphone
5. Your photo will be captured and displayed in the canvas below

## How It Works

1. **Camera Access**: The app requests access to your webcam using the MediaDevices API and displays the live feed
2. **Speech Recognition**: When you click the speak button, the Web Speech API starts listening for voice commands
3. **Voice Detection**: The app analyzes your speech and checks if it contains the word "cheese"
4. **Photo Capture**: When "cheese" is detected, the current video frame is drawn to a canvas element, creating a snapshot

## Browser Requirements

This application requires a browser that supports:
- **Web Speech API**: Chrome, Edge, Safari (partial support)
- **MediaDevices API**: All modern browsers
- **Camera access**: Requires HTTPS or localhost

**Recommended browsers**: Google Chrome, Microsoft Edge, Safari

## Project Structure

```
cheese/
├── index.html          # Main HTML page
├── main.js             # JavaScript logic for camera and speech
├── package.json        # Node.js dependencies
├── src/
│   ├── input.css       # Tailwind CSS import
│   └── output.css      # Compiled Tailwind CSS
└── README.md           # This file
```

## Development

To modify the styling:
1. Edit `src/input.css`
2. Rebuild the CSS: `npx @tailwindcss/cli -i src/input.css -o src/output.css`

## Notes

- Speech recognition currently uses online/cloud-based processing (requires internet connection)
- The project includes commented-out code for on-device speech recognition as an alternative implementation
- Camera permissions must be granted by the user
- The app works best in a quiet environment for accurate speech recognition

## License

MIT License

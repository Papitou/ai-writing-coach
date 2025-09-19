# AI Writing Coach

This is a demo application for the Chrome Built-in AI Challenge, showcasing an AI Writing Coach that runs entirely on the client-side using Chrome's integrated AI APIs (Gemini Nano).

## Demo Instructions

To run the application locally:

1.  Make sure you have a recent version of Chrome (Dev or Canary channel) with the required experimental flags enabled (`chrome://flags/#prompt-api-for-gemini-nano` and `chrome://flags/#optimization-guide-on-device-model`).
2.  Install dependencies: `npm install`
3.  Run the development server: `npm run dev`
4.  Open [http://localhost:9002](http://localhost:9002) in your browser.

## Core Features

The application is built around three main use cases, all powered by on-device AI.

### 1. Text Improve
-   **URL**: `/text-improve`
-   **Description**: Allows you to rewrite and refine any text. You can enter your original text and provide an instruction (e.g., "Make it more professional," "Summarize it in three bullet points"). The local Rewriter API processes the request without sending your data to the cloud.

### 2. Image to Post
-   **URL**: `/image-to-post`
-   **Description**: This feature is designed to generate social media posts from an image.
-   **Known Limitation**: The required multimodal `Prompt API` for image analysis is not yet available in Chrome. This section is a stub and will display an error message, demonstrating how the application would handle such a feature.

### 3. Audio to Email
-   **URL**: `/audio-to-email`
-   **Description**: Lets you record your voice and transcribe it into a polished email draft. It uses the browser's built-in speech recognition capabilities and then formats the transcribed text into a professional email structure using the Rewriter API.

## Accessibility Features

This application includes several client-side accessibility features to enhance user experience, available via the ♿ icon in the header:

-   **Dyslexia Mode**: Switches to the OpenDyslexic font for improved readability.
-   **High Contrast Mode**: Applies a high-contrast color theme across the UI.
-   **Keyboard Navigation**: Enhanced focus indicators for seamless navigation using the keyboard.
-   **Voice Commands (Stub)**: A stub for future implementation of voice-controlled actions using the Web Speech API.

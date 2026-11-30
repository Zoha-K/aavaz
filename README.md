# Aavaz

**Government support, made easier to discover.**

Aavaz is a multilingual government welfare scheme discovery prototype designed to make public scheme information easier to explore through text and browser-based voice input.

## Problem

People may struggle to discover relevant government welfare schemes because information is spread across different websites, eligibility requirements can be confusing, and language barriers make information harder to access.

## Solution

Aavaz provides a simple interface where users can describe their needs and receive suggestions from a small catalogue of government schemes, together with eligibility guidance and official website links.

## Current features

- Text-based scheme discovery
- Browser-based speech recognition where supported
- Language selector for supported browser speech-recognition options
- Basic writing-system detection for several Indian scripts
- Scheme catalogue with official links
- Responsive interface
- Docker Compose setup
- No login or paid API key required

## Languages and limitations

The interface provides language selections for English, Hindi, Telugu, Tamil, Kannada, Malayalam, Bengali, Marathi, Gujarati, Punjabi, Odia and Urdu.

The current backend detects several writing systems in typed text. Its keyword matching is limited and does not constitute full translation or natural-language understanding.

Voice recognition depends on browser and device support. Selecting a language does not guarantee that the browser supports speech recognition in that language.

This prototype does not claim complete coverage of all Indian languages, dialects or government schemes.

## Technology

- Node.js
- Native HTTP server
- HTML, CSS and JavaScript
- Browser Web Speech API, when available
- Docker and Docker Compose

## Run locally

Requirements: Node.js 20 or newer.

```bash
npm start
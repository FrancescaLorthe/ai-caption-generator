This project is a simple AI-powered caption generator for social media posts. The user enters a short description of a post, selects a tone (trendy, luxury, or funny), and the app generates an Instagram-style caption with hashtags using a local AI model.

This feature is designed to simulate how AI tools can support content creation and digital marketing workflows.

## 🤖 API / Service Used
This project uses Ollama, a local LLM runtime.

Model: gemma:2b
Endpoint: http://localhost:11434/api/generate
No API key required.

## ▶️ How to run

1. Install dependencies:
npm install

2. Start Ollama:
ollama run gemma:2b

3. Start React app:
npm start
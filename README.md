#Node.js terminal program

##About the Project

This is an AI Request and Response Project where three questions are sent to GroqCloud, and each answer is displayed alongside its matching question. The program contains reusable functions and error handling.

##Project Features

Ask 3 questions from an array within the program
Display questions and results together in terminal.
Handle errors.

##Technology Used

Node.js
JavaScript
groq-sdk
dotenv

##How to Setup

1. Install dependencies with npm install.
2. Create .env in the project folder.
3. Add GROQ_API_KEY=your_key_here, replacing the placeholder privately.
4. Keep .env and node_modules/ excluded through .gitignore.

##How to Run

Run this command from the project folder: node app.mjs

##Testing

- With internet connected: all three questions and their answers are displayed.
- With internet disconnected: “Request failed: Connection error.” appears for each question, and the loop continues.

##What I've Learnt

SDK and AI Integration
How to: - handle live AI Requests and Responses - extract Text from Multiple Response Block. (learnt in earlier exercises, not features of this program) - handle an Empty Text Result (learnt in earlier exercises, not features of this program)

// AI & API PRACTICE DRILLS

// Test Practice:
// ---------------------

// import 'dotenv/config';
// import Groq from 'groq-sdk';

// const apiKey = process.env.GROQ_API_KEY;

// if (!apiKey) {
//   throw new Error('Missing GROQ_API_KEY in configuration');
// }

// const client = new Groq({ apiKey });

// console.log('Configuration loaded; client created');

// async function testConnection() {
//   try {
//     const response = await client.chat.completions.create({
//       model: 'openai/gpt-oss-20b',
//       messages: [
//         {
//           role: 'user',
//           content: 'Say hello in one short sentence.',
//         },
//       ],
//     });

//     // console.log(response);
//     const answer = response.choices[0].message.content;
//     console.log(answer);
//   } catch (error) {
//     console.log(`Request failed: ${error.message}`);
//   }
// }

// testConnection();

// -------------------------------

// Open Notes Practice: 1

// Your current function always sends the same greeting request. Next, make it accept a question and return the answer, so another function can use it.

// The responsibilities will be:
// Function	Responsibility
// askAI(question)	Send the supplied question and return the generated text
// main()	Call askAI(), display its returned answer, and catch errors

// The question parameter supplies the user message’s content. It doesn’t replace role: 'user'.

// Open-notes task: Refactor your existing code:
// 1. Rename testConnection() to askAI(question).
// 2. Use the question parameter instead of the fixed 'Say hello…' string.
// 3. Return the extracted answer instead of logging it inside askAI().
// 4. Move error handling into a new async function named main().
// 5. Inside its try block, await askAI('What is a JavaScript Promise? Answer in one sentence.'), then log the returned string.
// 6. Call main() at the bottom, replacing the old testConnection() call.
// Keep your imports, configuration check, client, and model unchanged.

// Expected output: your configuration message followed by a sentence explaining a Promise. The exact wording can vary.

// import 'dotenv/config';
// import Groq from 'groq-sdk';

// const apiKey = process.env.GROQ_API_KEY;

// if (!apiKey) {
//   throw new Error('Missing GROQ_API_KEY in configuration');
// }

// const client = new Groq({ apiKey });

// console.log('Configuration loaded; client created');

// async function askAI(question) {
//   const response = await client.chat.completions.create({
//     model: 'openai/gpt-oss-20b',
//     messages: [
//       {
//         role: 'user',
//         content: question,
//       },
//     ],
//   });
//   const askQuestion = response.choices[0].message.content;
//   return askQuestion;
// }

// async function main() {
//   try {
//     const answer = await askAI(
//       'What is a JavaScript Promise? Answer in one sentence.',
//     );
//     console.log(answer);
//   } catch (error) {
//     console.log(`Request failed: ${error.message}`);
//   }
// }

// main();

// ----------------------------------

// Open Notes Practice: 2

import 'dotenv/config';
import Groq from 'groq-sdk';

const apiKey = process.env.GROQ_API_KEY;

if (!apiKey) {
  throw new Error('Missing GROQ_API_KEY in configuration');
}

const client = new Groq({ apiKey });

console.log('Configuration loaded; client created');

async function askAI(question) {
  const response = await client.chat.completions.create({
    model: 'openai/gpt-oss-20b',
    messages: [
      {
        role: 'user',
        content: question,
      },
    ],
  });
  const askQuestion = response.choices[0].message.content;
  return askQuestion;
}

async function main() {
  const questions = [
    'Is Web Development a viable option in 2026 - 2027? Answer in one short sentence, using no more than 20 words.',
    'How long does it take to study Web Development? Answer in one short sentence, using no more than 20 words.',
    'What are the top 5 career areas to pursue in 2027? Answer in one short sentence, using no more than 20 words.',
  ];

  for (const question of questions) {
    try {
      const answer = await askAI(question);
      const message = `
      Question: ${question}
      Answer: ${answer}
      `;
      console.log(message);
    } catch (error) {
      console.log(`Request failed: ${error.message}`);
    }
  }
}

main();

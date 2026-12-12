import 'dotenv/config';
import Groq from 'groq-sdk';

const apiKey = process.env.GROQ_API_KEY;

if (!apiKey) {
  throw new Error('Missing GROQ_API_KEY in configuration');
}

const client = new Groq({ apiKey });

console.log('Configuration loaded; client created');

async function testConnection() {
  try {
    const response = await client.chat.completions.create({
      model: 'openai/gpt-oss-20b',
      messages: [
        {
          role: 'user',
          content: 'Say hello in one short sentence.',
        },
      ],
    });

    // console.log(response);
    const answer = response.choices[0].message.content;
    console.log(answer);
  } catch (error) {
    console.log(`Request failed: ${error.message}`);
  }
}

testConnection();

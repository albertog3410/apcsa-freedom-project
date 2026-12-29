


import { generateText } from 'ai';

const { text } = await generateText({
  model: 'spacexai/grok-4.7',
  prompt: 'Explain the concept of quantum entanglement.',
});

console.log(text);





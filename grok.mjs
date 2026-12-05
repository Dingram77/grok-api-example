#!/usr/bin/env node
// Minimal Grok API example (Grok for Builders demo).
// Sends one prompt to xAI's chat completions endpoint and prints the reply.
//
// Usage:
//   XAI_API_KEY=your_key node grok.mjs "Your prompt here"
//   node grok.mjs            (uses a default test prompt; key read from env or .env)
//
// Optional: GROK_MODEL=<model name> to pick a model (see https://docs.x.ai/docs/models).

import { readFileSync, existsSync } from 'node:fs';

function loadKey() {
  if (process.env.XAI_API_KEY) return process.env.XAI_API_KEY;
  if (existsSync('.env')) {
    const m = readFileSync('.env', 'utf8').match(/^\s*XAI_API_KEY\s*=\s*"?([^"\r\n]+)"?/m);
    if (m) return m[1].trim();
  }
  console.error('XAI_API_KEY is not set. Copy .env.example to .env and add your key from https://console.x.ai');
  process.exit(1);
}

const key = loadKey();
const model = process.env.GROK_MODEL || 'grok-4';
const prompt = process.argv.slice(2).join(' ') ||
  'In two sentences, explain what makes a great short-form real estate video hook.';

const res = await fetch('https://api.x.ai/v1/chat/completions', {
  method: 'POST',
  headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
  body: JSON.stringify({
    model,
    messages: [
      { role: 'system', content: 'You are a concise, practical assistant.' },
      { role: 'user', content: prompt },
    ],
  }),
});

if (!res.ok) {
  console.error(`Grok API error ${res.status}: ${await res.text()}`);
  process.exit(1);
}

const data = await res.json();
console.log(data.choices?.[0]?.message?.content ?? '(no content returned)');
if (data.usage) {
  console.error(`\n[model: ${data.model} | tokens: ${data.usage.prompt_tokens} in, ${data.usage.completion_tokens} out]`);
}

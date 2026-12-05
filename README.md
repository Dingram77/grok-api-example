# grok-api-example

A minimal Node.js script that calls the [xAI Grok API](https://docs.x.ai/) with a test prompt. Built as a **Grok for Builders** demo.

I'm Donnie Ingram, a licensed real estate agent in Oklahoma City who builds AI tools for my own business (lead follow-up, content, and Instagram automation). This repo is the smallest working starting point for those tools: one file, no dependencies, plain `fetch`.

## Setup

1. Install Node.js 18 or newer.
2. Get an API key at [console.x.ai](https://console.x.ai).
3. Copy `.env.example` to `.env` and paste your key (`.env` is git-ignored), or set `XAI_API_KEY` in your shell.

## Run

```bash
node grok.mjs
node grok.mjs "Write three hooks for a reel about a 1960s ranch remodel in Moore, OK"
```

The reply prints to the terminal, followed by the model name and token usage.

To use a different model, set `GROK_MODEL` (see [xAI models](https://docs.x.ai/docs/models)).

## License

MIT

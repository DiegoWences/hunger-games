# Hunger Games Simulator

A narrated Hunger Games simulator for playing with friends. Add the tributes' names, pick a tone and a number of days, and the app tells the story of the Games day by day. It shows illustrated events, plays cannon shots for the fallen, uses a different voice for each character in the dialogues, and ends by crowning a victor.

Claude writes the story. If no AI is available, the app falls back to built-in templates, so it always works. The interface and the story are available in **English and Spanish**.

> Fan-made project for fun. Not affiliated with or endorsed by the authors or rights holders of *The Hunger Games*.

---

## Features

- **Tributes**: up to 48 names. Each one gets a random district at the reaping. Gender is guessed from the first name (so the story and voices use the right pronouns), and you can change it by hand.
- **Game length**: 3 to 7 days, or *Auto* based on the number of tributes. The selector shows an approximate duration (about 10 min for 3 days, plus 5 min for each extra day).
- **Tone**: *humorous*, *epic* (adult, graphic) or *chaotic*.
- **AI story**: Claude writes the introduction, the arena, and every day's events and dialogues. The server decides who dies on which day, so the AI only narrates and never picks the winner.
- **Extras**: a random edition number (Quarter Quells every 25 years), Capitol interventions, and sometimes a tribute who is related to a character from the saga.
- **Voices**: a narrator plus a separate voice for each character, matched to their gender (Azure neural voices, Claude voices on claude.ai, or the browser's built-in speech).
- **Audio**: background music during the intro, cannon shots, and a finale theme for the victor.
- **Auto mode**: the game moves forward on its own after each event is read aloud.
- Names and options are saved in the browser (`localStorage`).

---

## How it works

```
Browser (public/)                          Node server (server/)                External APIs
──────────────────                         ─────────────────────                ─────────────
setup.js  → names, days, tone
game/plan.js → who dies each day,
               edition, arena, Capitol
game/generate.js ── POST /api/sample ───▶  story.js  validates game data  ──▶  Claude (Anthropic API)
                    {kind, game data}       and builds the prompt
                                            limits.js  origin + rate limits
voice/narrator.js ── POST /api/tts ─────▶  azure.js ─────────────────────────▶ Azure Speech (TTS)
                  ◀── mp3 audio ──────────
```

### Frontend (`public/`)

This is plain HTML, CSS and ES modules, with no build step.

| Path | Role |
|---|---|
| `js/main.js` | Entry point: wires up options, language, setup and game controls |
| `js/setup.js` | Setup screen: tribute list, gender, number of days |
| `js/game/plan.js` | Plans the game: victims per day, winner, edition, arena, Capitol events |
| `js/game/generate.js` | Gets the text for the intro and each day, from the AI or from local templates. Also cleans up the AI's reply: only the planned victims die, nobody talks after dying, and every victim gets an event |
| `js/game/play.js` | Game flow (intro → arena → reaping → days/cannons → winner), rendering and narration |
| `js/prompts.js` | All AI prompts in English and Spanish. The browser and the server share this file |
| `js/ai.js` | Connects to the AI: `window.claude` on claude.ai, otherwise the server's `/api/*` |
| `js/voice/` | Narrator and voice selection (Azure → Claude TTS → browser `speechSynthesis`) |
| `js/audio/` | Music and sound effects |
| `js/constants/` | Arenas, districts, Capitol events, templates, illustrations, voices |
| `js/i18n.js` | UI translations. The default is the browser's language. The language is locked while a game is in progress |

### Backend (`server/`)

This is a small Node HTTP server. Its only dependency is `@anthropic-ai/sdk`.

| File | Role |
|---|---|
| `index.js` | Serves `public/` and the API routes |
| `config.js` | Reads `.env` and the environment variables |
| `claude.js` | Calls Claude (`claude-opus-5-5` by default, with adaptive thinking) |
| `story.js` | Builds the prompt **on the server** from the game data. The data is checked against the game's own lists (arenas, Capitol events, relationships…), so `/api/sample` never accepts free text |
| `azure.js` | Lists Azure voices and turns text into MP3 audio. The key never leaves the server |
| `limits.js` | Abuse protection (see below) |

#### API

| Route | Description |
|---|---|
| `GET /api/status` | Whether the AI and Azure voices are available, and which model is used |
| `GET /api/voices?lang=en\|es` | Azure neural voices for that language |
| `POST /api/tts` | `{ text, voice }` → MP3 |
| `POST /api/sample` | `{ kind: 'intro' \| 'dia', i, game }` → `{ text }` (the story as JSON) |

#### Abuse protection

The API keys are paid, so the public endpoints are protected in three ways:

1. **Same origin only**: POST requests must come from the site itself, or from an origin listed in `ALLOWED_ORIGINS`.
2. **Per-visitor limits per hour** (by IP, using `X-Forwarded-For` when behind a proxy).
3. **Global daily caps** on TTS characters and AI calls. The day resets at midnight, Europe/Madrid time.

These counters are kept in memory. They reset when the server restarts and assume a **single instance**.

#### Fallbacks

- **No `ANTHROPIC_API_KEY`**: the story is built from local templates.
- **No Azure keys**: the app uses the browser's speech synthesis.
- **Running inside claude.ai as an artifact**: the page uses `window.claude` for the AI and the voices, and doesn't need the server.

---

## Running locally

Requirements: **Node.js 18+**.

```bash
git clone https://github.com/DiegoWences/hunger-games.git
cd hunger-games
npm install
cp .env.example .env    # then fill in your keys
npm start               # or: npm run dev (restarts on file changes)
```

Then open <http://localhost:8080>.

### Environment variables

| Variable | Required | Default | Description |
|---|---|---|---|
| `ANTHROPIC_API_KEY` | for AI story | — | Key from <https://console.anthropic.com> |
| `AZURE_SPEECH_KEY` | for Azure voices | — | Key of an Azure *Speech services* resource |
| `AZURE_SPEECH_REGION` | for Azure voices | — | Region of that resource, e.g. `westeurope` |
| `ARENA_MODEL` | no | `claude-opus-5-5` | Claude model |
| `ARENA_EFFORT` | no | `medium` | Effort level (`low`, `medium`, `high`…) |
| `PORT` | no | `8080` | HTTP port (Render sets it automatically) |
| `RATE_TTS_PER_HOUR` | no | `300` | Voice lines per visitor per hour |
| `RATE_SAMPLE_PER_HOUR` | no | `40` | AI calls per visitor per hour |
| `DAILY_TTS_CHARS` | no | `300000` | TTS characters per day, all visitors combined |
| `DAILY_SAMPLE_CALLS` | no | `200` | AI calls per day, all visitors combined |
| `ALLOWED_ORIGINS` | no | — | Comma-separated extra origins allowed to call the API |

A typical game makes about 100 TTS requests and about 11 AI calls.

---

## Deploying to Render

The app runs as a single Render **Web Service**.

1. In the Render dashboard, choose **New → Web Service** and connect this GitHub repository.
2. Settings:
   - **Runtime**: Node
   - **Build command**: `npm install`
   - **Start command**: `npm start`
   - **Instances**: 1 (the rate limits are kept in memory)
3. Under **Environment**, add `ANTHROPIC_API_KEY`, `AZURE_SPEECH_KEY` and `AZURE_SPEECH_REGION`, plus any optional variables from the table above. Don't set `PORT`; Render provides it.
4. Create the service. When it's live, it's available at `https://<your-service>.onrender.com`.

### Deploying updates

**Auto-Deploy is turned off** for this service, so pushing to `main` does **not** deploy anything. To publish a new version:

1. Push your changes to `main`.
2. In the Render dashboard, open the service and choose **Manual Deploy → Deploy latest commit**.

To check that it worked, open `https://<your-service>.onrender.com/api/status`. It should return `{"ai":true,"model":"…","azure":true}`. The service logs show one line per AI call with its duration, plus a warning when a rate limit or daily cap is reached.

> On Render's free plan, the service goes to sleep when it's idle, so the first request after a while can take some time. Restarts also reset the rate-limit counters.

---

## Project structure

```
├── server/            Node server (API + static files)
├── public/
│   ├── index.html
│   ├── css/arena.css
│   ├── audio/         background and finale music
│   └── js/            frontend modules (see above)
├── .env.example
└── package.json
```

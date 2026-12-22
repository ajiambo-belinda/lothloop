# ClothLoop

ClothLoop is a virtual try-on app built with React, TypeScript, Tailwind CSS,
Express, and the Clothsy AI API.

## Project layout

```text
client/   React pages and shared UI components
server/   Express API; keeps the Clothsy key off the browser
```

The client has separate routes for `/`, `/about`, `/occasions`, `/discover`,
`/studio`, and `/how-it-works`. Try-on selections and results are kept in the
current browser session; there are no accounts or database.

## Install

Install the frontend and server packages separately:

```powershell
cd .\client
npm install
cd ..\server
npm install
```

## Configure the Clothsy API key

Copy the example file and add the key you receive from Clothsy:

```powershell
cd .\server
Copy-Item .env.example .env
```

Set `CLOTHSY_API_KEY` in `server/.env`. Never put the key in client code or
commit the `.env` file.

## Run locally

Open two terminals from the project root.

Terminal 1:

```powershell
cd .\server
npm run dev
```

Terminal 2:

```powershell
cd .\client
npm run dev
```

Open the URL Vite prints, usually `http://localhost:5173`.

The try-on API requires adult-photo consent and accepts JPG or PNG images up to
4 MB each. Clothsy result URLs are temporary.

## Deploy on Render

The root `render.yaml` configures one Node web service that builds the client
and serves it through the Express server. To deploy:

1. In Render, choose **New → Blueprint** and connect this GitHub repository.
2. Keep the `CLOTHSY_API_KEY` value private when Render prompts for it; do not
   add it to the repository.
3. Wait for the deploy to finish, then open the Render URL and confirm
   `/api/health` returns `{"status":"ok"}`.

The free web service can sleep after 15 minutes without traffic and may take
about a minute to wake. Try-on polling state is held in server memory, so a
server restart during a pending try-on can interrupt that session.

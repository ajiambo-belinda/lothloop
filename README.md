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

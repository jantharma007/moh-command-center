# MOH AI Strategy Command Center

Interactive dashboard for managing the National AI Strategy for Health 2025–2027.

## What This Is

A standalone React web app with 4 tabs:
- **Command Center** — Executive summary with clickable cards linking to all sections
- **Use Cases** — All 41 AI use cases with editable status, RAG, readiness, and owner fields
- **Platform Domains** — 6 AI Platform Domains with partner mapping and tech status
- **Strategic Actions** — Threats, Priority Actions, and Areas for Improvement as a table tracker

All edits persist in the browser via `localStorage`. No backend required.

## Deploy with Claude Code

### Option A: Quick Deploy to Vercel (recommended)

```bash
# 1. Install dependencies
cd moh-command-center
npm install

# 2. Test locally
npm run dev
# Opens at http://localhost:5173

# 3. Deploy to Vercel
npx vercel
# Follow prompts. First time: link to a new project.
# It will give you a URL like: https://moh-command-center-xxx.vercel.app

# 4. (Optional) Set a custom domain or alias
npx vercel alias moh-command-center-xxx.vercel.app moh-cc.vercel.app
```

### Option B: Deploy to Netlify

```bash
npm install
npm run build
npx netlify deploy --prod --dir=dist
```

### Option C: Deploy to any static host

```bash
npm install
npm run build
# Upload the /dist folder to any web server, S3 bucket, or static host
```

## Sharing with Client

Once deployed, share the Vercel URL. The client:
- Opens the URL in any browser (mobile or desktop)
- Edits are saved in **their** browser's localStorage
- No login required
- Works offline after first load

## Upgrading to Multi-User (Supabase)

If you later need multiple people editing the same data:

1. Create a free Supabase project at https://supabase.com
2. Create 3 tables: `use_cases`, `domains`, `actions` matching the data structure in `App.jsx`
3. Replace the `ld()` and `sv()` functions in `App.jsx` with Supabase client calls:

```javascript
import { createClient } from '@supabase/supabase-js'
const supabase = createClient('YOUR_URL', 'YOUR_ANON_KEY')

async function ld(table, defaults) {
  const { data } = await supabase.from(table).select('*')
  return data?.length ? data : defaults
}

async function sv(table, data) {
  await supabase.from(table).upsert(data)
}
```

4. Add `@supabase/supabase-js` to dependencies
5. Redeploy

## Project Structure

```
moh-command-center/
├── index.html          # Entry HTML
├── package.json        # Dependencies
├── vite.config.js      # Vite configuration
└── src/
    ├── main.jsx        # React mount point
    └── App.jsx         # Full application (single file)
```

## Tech Stack

- React 18
- Vite 6
- No CSS framework (inline styles, navy/teal palette)
- localStorage for persistence
- Zero backend dependencies

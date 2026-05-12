# cp-template-monday

Third Horizon **Client Dashboard** template — Monday.com backend.

This is a turnkey, fork-and-go React + Vite + Supabase + Monday.com app. Edit one file (`src/config/CLIENT_CONFIG.ts`), set three GitHub Actions secrets, and you have a live, branded, password-protected dashboard for a client engagement.

## What's in the box

- **Project Plan** view — all projects grouped by Monday phase (groups), in a tidy table with status + priority chips.
- **Gantt Chart** — auto-scaled by min/max dates, phase swim-lanes, color-coded by status.
- **Baseball Cards** — one card per project with expand-for-detail, optional "Open in Monday" link.
- **Call Log** — meeting summary view (Zoom-transcript integration is the next step; bundled with seed data for now).
- **Supabase auth** — passcode sign-in with a client-side email allowlist enforced from `CLIENT_CONFIG`.
- **Demo mode** — `CLIENT_CONFIG.demoMode = true` ships a fully populated dashboard against bundled seed data, no API calls. Flip to `false` when wiring a real client board.

## To deploy for a new client

1. **Fork** this repo to `ds016683/cp-<client>-<contract-id>` (e.g. `cp-pomegranate-CMH-26-01-POM`).
2. Edit `src/config/CLIENT_CONFIG.ts`:
   - `clientName`, `appTitle`, brand colors
   - `basePath` → `/cp-<client>-<contract-id>/`
   - `demoMode: false`
   - `mondayBoardId: '<numeric board id>'`
   - `authAllowlist: ['@theirdomain.com', ...]`
3. Add three GitHub Actions secrets to the new repo:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `VITE_MONDAY_API_TOKEN`
4. Enable GitHub Pages → Source: GitHub Actions.
5. Push to `main` — GitHub Actions builds and deploys.

## Local development

```bash
cp .env.example .env.local   # then fill in
npm install
npm run dev
```

Demo mode is on by default, so the app renders without any env vars.

## Hard rules

- **Read-only against Monday.** No writes, no mutations, no comments. The integration token is scoped accordingly.
- **Never bake tokens into the source.** `import.meta.env.VITE_*` only.
- **Single-config-edit-per-client.** All client divergence lives in `CLIENT_CONFIG.ts`. If you find yourself editing other files, extract the variable into the config first.

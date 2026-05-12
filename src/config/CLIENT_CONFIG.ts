/**
 * CLIENT CONFIG — single edit point per fork
 *
 * To deploy this template for a new client:
 *   1. Fork or clone this repo, rename to cp-<client>-<contract-id>
 *   2. Edit the values in this file
 *   3. Set GitHub Actions secrets: VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY, VITE_MONDAY_API_TOKEN
 *   4. Push to main — GitHub Actions builds + deploys to Pages
 *
 * For demo / preview, leave DEMO_MODE=true and the app renders fully against bundled seed data.
 */

export const CLIENT_CONFIG = {
  // ── Identity ─────────────────────────────────────────────────────────
  /** Short client name shown in titles and drawer */
  clientName: 'Demo Client',
  /** Partner / consulting firm name */
  partnerName: 'Third Horizon Strategies',
  /** Header displayed inside the drawer */
  appTitle: 'Client Dashboard',
  /** Subtitle on the auth page */
  appSubtitle: 'Project intelligence for engagement teams',

  // ── Branding ─────────────────────────────────────────────────────────
  /** Primary brand hex (drawer background, gantt bars, accents) */
  primaryColor: '#234D8B',
  /** Secondary accent hex (active nav, highlights) */
  accentColor: '#F8C762',
  /** Status colors */
  successColor: '#00AC41',
  warningColor: '#FFBE00',
  dangerColor:  '#EF4E45',

  // ── Deployment ───────────────────────────────────────────────────────
  /**
   * GitHub Pages base path. MUST match the repo name.
   * For ds016683/cp-pomegranate-CMH-26-01-POM use '/cp-pomegranate-CMH-26-01-POM/'
   */
  basePath: '/cp-template-monday/',

  // ── Data source ──────────────────────────────────────────────────────
  /**
   * When true, the app renders entirely from bundled seed data (no API calls).
   * Flip to false for a live client deploy.
   */
  demoMode: true,

  /** Monday.com board ID this dashboard reads from (string, no quotes in Monday URL) */
  mondayBoardId: '0',

  /** Monday account slug (used for "Open in Monday" links) */
  mondayAccountSlug: 'thirdhorizonstrategies',

  // ── Auth ─────────────────────────────────────────────────────────────
  /**
   * Allowed email domains AND/OR exact emails.
   * On sign-in, the user's email must match one of these or the session is rejected.
   * Examples:  ['@thirdhorizon.com', 'demo@democlient.local']
   */
  authAllowlist: [
    '@thirdhorizon.com',
    '@thirdhorizonstrategies.com',
    'demo@democlient.local',
  ] as string[],

  /**
   * Default demo user shown on the sign-in page hint.
   * The actual Supabase user must be provisioned out-of-band.
   */
  demoCredentialHint: {
    email: 'demo@democlient.local',
    passcode: 'Demo1234',
  },
} as const;

export type ClientConfig = typeof CLIENT_CONFIG;

import { CLIENT_CONFIG } from '../config/CLIENT_CONFIG';
import type { Project, Phase } from './types';
import { DEMO_PHASES, DEMO_PROJECTS } from './seed-data';

/**
 * Monday.com client (read-only).
 *
 * Two modes:
 *   - DEMO_MODE=true  → returns bundled seed data, never calls Monday
 *   - DEMO_MODE=false → calls Monday GraphQL API using VITE_MONDAY_API_TOKEN
 *
 * Hard rule: this client NEVER writes to Monday. Read paths only.
 */

const MONDAY_API_URL = 'https://api.monday.com/v2';
const MONDAY_API_VERSION = '2024-01';

export interface MondayLoadResult {
  phases: Phase[];
  projects: Project[];
  source: 'demo' | 'live';
  warnings: string[];
}

export async function loadBoard(): Promise<MondayLoadResult> {
  if (CLIENT_CONFIG.demoMode) {
    return {
      phases: DEMO_PHASES,
      projects: DEMO_PROJECTS,
      source: 'demo',
      warnings: [],
    };
  }

  const token = import.meta.env.VITE_MONDAY_API_TOKEN;
  if (!token) {
    return {
      phases: DEMO_PHASES,
      projects: DEMO_PROJECTS,
      source: 'demo',
      warnings: ['VITE_MONDAY_API_TOKEN not set — falling back to demo data'],
    };
  }
  const boardId = CLIENT_CONFIG.mondayBoardId as string;
  if (!boardId || boardId === '0') {
    return {
      phases: DEMO_PHASES,
      projects: DEMO_PROJECTS,
      source: 'demo',
      warnings: ['CLIENT_CONFIG.mondayBoardId not set — falling back to demo data'],
    };
  }

  const query = `
    query GetBoard($boardId: [ID!]) {
      boards(ids: $boardId) {
        id
        name
        groups { id title }
        items_page(limit: 200) {
          items {
            id
            name
            group { id title }
            column_values { id text type }
          }
        }
      }
    }
  `;

  const res = await fetch(MONDAY_API_URL, {
    method: 'POST',
    headers: {
      'Authorization': token,
      'Content-Type': 'application/json',
      'API-Version': MONDAY_API_VERSION,
    },
    body: JSON.stringify({ query, variables: { boardId: [CLIENT_CONFIG.mondayBoardId] } }),
  });

  if (!res.ok) throw new Error(`Monday API HTTP ${res.status}`);
  const json = await res.json();
  if (json.errors) throw new Error(`Monday GraphQL: ${JSON.stringify(json.errors)}`);

  const board = json.data?.boards?.[0];
  if (!board) throw new Error('Monday: board not found or token lacks access');

  const phases: Phase[] = (board.groups ?? []).map((g: { id: string; title: string }) => ({
    id: g.id,
    label: g.title,
  }));

  const projects: Project[] = (board.items_page?.items ?? []).map(
    (it: {
      id: string;
      name: string;
      group: { id: string; title: string };
      column_values: { id: string; text: string; type: string }[];
    }) => mapItem(it)
  );

  return { phases, projects, source: 'live', warnings: [] };
}

interface MondayItem {
  id: string;
  name: string;
  group: { id: string; title: string };
  column_values: { id: string; text: string; type: string }[];
}

/**
 * Best-effort mapping of arbitrary Monday columns to our Project shape.
 *
 * Strategy: match by column TYPE first (date / status), then by common id/title patterns.
 * Anything we can't classify lands in `notes` so the data is still visible.
 */
function mapItem(it: MondayItem): Project {
  let startDate: string | null = null;
  let targetDate: string | null = null;
  let statusText = '';
  let priorityText = '';
  let accountable = '';
  let responsible = '';
  let description = '';
  const extras: string[] = [];

  for (const cv of it.column_values) {
    const id = (cv.id || '').toLowerCase();
    const txt = cv.text || '';
    if (!txt) continue;

    if (cv.type === 'date') {
      // Pick the earliest as start, the latest as target.
      // Heuristic: ids containing "start" → start, "target"/"end"/"due" → target.
      if (id.includes('start')) startDate = txt;
      else if (id.includes('target') || id.includes('end') || id.includes('due')) targetDate = txt;
      else if (!startDate) startDate = txt;
      else if (!targetDate) targetDate = txt;
    } else if (cv.type === 'status' || cv.type === 'color') {
      if (!statusText) statusText = txt;
    } else if (cv.type === 'long_text' || cv.type === 'long-text') {
      if (!description) description = txt;
    } else if (id.includes('account') || id.includes('owner')) {
      accountable = txt;
    } else if (id.includes('respons') || id.includes('assigne')) {
      responsible = txt;
    } else if (id.includes('priorit')) {
      priorityText = txt;
    } else {
      extras.push(`${cv.id}: ${txt}`);
    }
  }

  return {
    id: it.id,
    name: it.name,
    phase: it.group.title,
    description,
    accountable,
    responsible,
    startDate,
    targetDate,
    status: normalizeStatus(statusText),
    priority: normalizePriority(priorityText),
    notes: extras.join('\n'),
    mondayUrl: `https://${CLIENT_CONFIG.mondayAccountSlug}.monday.com/boards/${CLIENT_CONFIG.mondayBoardId}/pulses/${it.id}`,
  };
}

function normalizeStatus(s: string): Project['status'] {
  const t = s.toLowerCase();
  if (!t) return 'not-started';
  if (t.includes('done') || t.includes('complete')) return 'complete';
  if (t.includes('overdue') || t.includes('late')) return 'overdue';
  if (t.includes('risk') || t.includes('block') || t.includes('hold')) return 'at-risk';
  if (t.includes('not start') || t.includes('queue') || t.includes('backlog')) return 'not-started';
  return 'on-track';
}

function normalizePriority(s: string): Project['priority'] {
  const t = s.toLowerCase();
  if (t.includes('urgent') || t.includes('critical') || t.includes('very high')) return 'urgent';
  if (t.includes('high')) return 'high';
  if (t.includes('low')) return 'low';
  return 'medium';
}

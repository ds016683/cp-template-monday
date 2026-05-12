/**
 * Domain types for the client dashboard.
 *
 * A "Project" maps to one Monday.com item (or one Notion DB row in the Notion variant).
 * A "Phase" maps to one Monday.com group (column to the left of items in the board view).
 */

export type ProjectStatus = 'on-track' | 'at-risk' | 'overdue' | 'complete' | 'not-started';
export type ProjectPriority = 'urgent' | 'high' | 'medium' | 'low';

export interface Project {
  /** Monday item id, or stable id in demo mode */
  id: string;
  /** Display name */
  name: string;
  /** Phase / group label */
  phase: string;
  /** Free-text description */
  description: string;
  /** Owner / accountable person */
  accountable: string;
  /** Doer / responsible person */
  responsible: string;
  /** ISO start date */
  startDate: string | null;
  /** ISO target date */
  targetDate: string | null;
  status: ProjectStatus;
  priority: ProjectPriority;
  /** Free-form notes / current state */
  notes: string;
  /** Direct link back to Monday item (optional) */
  mondayUrl?: string;
}

export interface Phase {
  id: string;
  label: string;
}

export interface CallLogEntry {
  id: string;
  date: string;        // ISO
  attendees: string[];
  topic: string;
  summary: string;
  actionItems: string[];
}

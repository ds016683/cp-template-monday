import type { Project } from '../lib/types';
import { CLIENT_CONFIG } from '../config/CLIENT_CONFIG';

export const STATUS_LABEL: Record<Project['status'], string> = {
  'on-track':    'On Track',
  'at-risk':     'At Risk',
  'overdue':     'Overdue',
  'complete':    'Complete',
  'not-started': 'Not Started',
};

export function statusColor(s: Project['status']): string {
  switch (s) {
    case 'on-track':    return CLIENT_CONFIG.successColor;
    case 'at-risk':     return CLIENT_CONFIG.warningColor;
    case 'overdue':     return CLIENT_CONFIG.dangerColor;
    case 'complete':    return '#6F7072';
    case 'not-started': return '#8096B2';
  }
}

export const PRIORITY_LABEL: Record<Project['priority'], string> = {
  urgent: 'Urgent',
  high:   'High',
  medium: 'Medium',
  low:    'Low',
};

export function priorityColor(p: Project['priority']): string {
  switch (p) {
    case 'urgent': return CLIENT_CONFIG.dangerColor;
    case 'high':   return CLIENT_CONFIG.warningColor;
    case 'medium': return CLIENT_CONFIG.accentColor;
    case 'low':    return '#8096B2';
  }
}

export function fmtDate(iso: string | null | undefined): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

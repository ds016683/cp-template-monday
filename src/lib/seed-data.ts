import type { Project, Phase, CallLogEntry } from './types';

export const DEMO_PHASES: Phase[] = [
  { id: 'phase-ongoing', label: 'Ongoing Project Management' },
  { id: 'phase-1',       label: 'Phase 1: Intelligence and Discovery' },
  { id: 'phase-2',       label: 'Phase 2: Model Design and Pitch Development' },
  { id: 'phase-3',       label: 'Phase 3: Execution and Activation' },
];

export const DEMO_PROJECTS: Project[] = [
  // ── Ongoing ────────────────────────────────────────────────────
  {
    id: 'demo-1', name: 'Weekly Status Cadence', phase: 'Ongoing Project Management',
    description: 'Recurring stand-up and status broadcast to the steering committee.',
    accountable: 'Cheryl Matochik', responsible: 'David Smith',
    startDate: '2026-01-08', targetDate: null,
    status: 'on-track', priority: 'medium',
    notes: 'Cadence locked to Thursdays 10:00 CT. Recap doc in Dropbox.',
  },
  {
    id: 'demo-2', name: 'Stakeholder Communications', phase: 'Ongoing Project Management',
    description: 'Email + Slack channels coordinated across both teams.',
    accountable: 'David Smith', responsible: 'Lindsay Jubelt',
    startDate: '2026-01-08', targetDate: null,
    status: 'on-track', priority: 'low',
    notes: 'Aligned on shared Slack #pomegranate-th channel.',
  },
  {
    id: 'demo-3', name: 'Risk and Issues Log', phase: 'Ongoing Project Management',
    description: 'Tracked weekly. Reviewed at every steering meeting.',
    accountable: 'Cheryl Matochik', responsible: 'David Smith',
    startDate: '2026-01-08', targetDate: null,
    status: 'at-risk', priority: 'high',
    notes: 'Two items currently flagged — see notes pane.',
  },

  // ── Phase 1 ────────────────────────────────────────────────────
  {
    id: 'demo-4', name: 'Stakeholder Interviews', phase: 'Phase 1: Intelligence and Discovery',
    description: 'Interview clinical, ops, and finance leads. 12 conversations.',
    accountable: 'Cheryl Matochik', responsible: 'David Smith',
    startDate: '2026-02-01', targetDate: '2026-03-15',
    status: 'complete', priority: 'high',
    notes: 'All 12 done. Synthesis in Phase 1 deck.',
  },
  {
    id: 'demo-5', name: 'Market Landscape Scan', phase: 'Phase 1: Intelligence and Discovery',
    description: 'External market and competitive analysis.',
    accountable: 'David Smith', responsible: 'Topher Rasmussen',
    startDate: '2026-02-15', targetDate: '2026-04-01',
    status: 'on-track', priority: 'medium',
    notes: 'First pass complete. Refresh queued for Q3.',
  },
  {
    id: 'demo-6', name: 'Internal Data Audit', phase: 'Phase 1: Intelligence and Discovery',
    description: 'Catalog of available internal data sources.',
    accountable: 'David Smith', responsible: 'Bo Nemelka',
    startDate: '2026-03-01', targetDate: '2026-04-30',
    status: 'overdue', priority: 'high',
    notes: 'Held up waiting on legal review of the data-share agreement.',
  },

  // ── Phase 2 ────────────────────────────────────────────────────
  {
    id: 'demo-7', name: 'Operating Model Options', phase: 'Phase 2: Model Design and Pitch Development',
    description: 'Three candidate operating models for the partnership.',
    accountable: 'Cheryl Matochik', responsible: 'David Smith',
    startDate: '2026-04-01', targetDate: '2026-05-15',
    status: 'on-track', priority: 'urgent',
    notes: 'Model A is leading. Final selection at May steering.',
  },
  {
    id: 'demo-8', name: 'Financial Model', phase: 'Phase 2: Model Design and Pitch Development',
    description: 'Five-year P&L for the selected operating model.',
    accountable: 'Aisha Waheed', responsible: 'David Smith',
    startDate: '2026-04-15', targetDate: '2026-06-01',
    status: 'on-track', priority: 'high',
    notes: 'First draft circulating for finance review.',
  },
  {
    id: 'demo-9', name: 'Pitch Deck v1', phase: 'Phase 2: Model Design and Pitch Development',
    description: 'Investor-grade narrative deck for board approval.',
    accountable: 'David Smith', responsible: 'Cheryl Matochik',
    startDate: '2026-05-01', targetDate: '2026-06-15',
    status: 'not-started', priority: 'medium',
    notes: 'Kicks off after Model selection lands.',
  },

  // ── Phase 3 ────────────────────────────────────────────────────
  {
    id: 'demo-10', name: 'Implementation Plan', phase: 'Phase 3: Execution and Activation',
    description: 'Detailed 12-month implementation roadmap.',
    accountable: 'Cheryl Matochik', responsible: 'David Smith',
    startDate: '2026-06-15', targetDate: '2026-08-01',
    status: 'not-started', priority: 'high',
    notes: 'Drafting begins post-board approval.',
  },
  {
    id: 'demo-11', name: 'Go-to-Market Launch', phase: 'Phase 3: Execution and Activation',
    description: 'Public launch + comms plan.',
    accountable: 'David Smith', responsible: 'Lindsay Jubelt',
    startDate: '2026-08-15', targetDate: '2026-10-01',
    status: 'not-started', priority: 'medium',
    notes: '',
  },
  {
    id: 'demo-12', name: 'Year-1 Performance Review', phase: 'Phase 3: Execution and Activation',
    description: 'Twelve-month-in retrospective and recalibration.',
    accountable: 'Cheryl Matochik', responsible: 'David Smith',
    startDate: '2027-01-15', targetDate: '2027-02-28',
    status: 'not-started', priority: 'low',
    notes: '',
  },
];

export const DEMO_CALL_LOG: CallLogEntry[] = [
  {
    id: 'call-1',
    date: '2026-05-01T15:00:00Z',
    attendees: ['Cheryl Matochik', 'David Smith', 'Topher Rasmussen'],
    topic: 'Phase 2 kickoff',
    summary: 'Reviewed Phase 1 synthesis and aligned on operating model evaluation criteria.',
    actionItems: [
      'Cheryl to share Phase 1 deck by EOW',
      'David to draft model option sketches',
      'Topher to pull comparable case studies',
    ],
  },
  {
    id: 'call-2',
    date: '2026-04-24T18:30:00Z',
    attendees: ['David Smith', 'Bo Nemelka'],
    topic: 'Data audit blockers',
    summary: 'Discussed legal-review hold-up on the data-share agreement.',
    actionItems: [
      'Bo to escalate to General Counsel by Tuesday',
      'David to identify backup data sources in case of delay',
    ],
  },
];

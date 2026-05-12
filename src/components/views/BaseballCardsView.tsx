import { useState } from 'react';
import { ChevronDown, ChevronRight, ExternalLink } from 'lucide-react';
import { useBoard } from '../../hooks/useBoard';
import { CLIENT_CONFIG } from '../../config/CLIENT_CONFIG';
import { fmtDate, PRIORITY_LABEL, priorityColor, STATUS_LABEL, statusColor } from '../../lib/format';
import type { Project } from '../../lib/types';

export function BaseballCardsView() {
  const { data, loading, error } = useBoard();

  if (loading) return <ViewShell><div className="flex h-64 items-center justify-center text-sm text-app-muted">Loading…</div></ViewShell>;
  if (error)   return <ViewShell><div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</div></ViewShell>;
  if (!data)   return null;

  const groups = data.phases
    .map(ph => ({ phase: ph.label, projects: data.projects.filter(p => p.phase === ph.label) }))
    .filter(g => g.projects.length > 0);

  return (
    <ViewShell>
      <div className="mb-6">
        <h1 className="text-2xl font-bold" style={{ color: CLIENT_CONFIG.primaryColor }}>
          Baseball Cards
        </h1>
        <p className="mt-1 text-sm text-app-muted">
          {data.projects.length} projects across {data.phases.length} phases
          {data.source === 'demo' && <span className="ml-2 rounded bg-amber-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-700">Demo data</span>}
        </p>
      </div>

      <div className="space-y-8">
        {groups.map(g => (
          <section key={g.phase}>
            <h2
              className="mb-3 inline-block rounded-md px-3 py-1.5 text-sm font-bold"
              style={{ background: CLIENT_CONFIG.primaryColor, color: '#fff' }}
            >
              {g.phase}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {g.projects.map(p => <Card key={p.id} project={p} />)}
            </div>
          </section>
        ))}
      </div>
    </ViewShell>
  );
}

function Card({ project }: { project: Project }) {
  const [expanded, setExpanded] = useState(false);
  const sc = statusColor(project.status);
  const pc = priorityColor(project.priority);

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      {/* Top stripe */}
      <div className="h-1.5" style={{ background: sc }} />

      <div className="p-4">
        <div className="mb-2 flex items-start justify-between gap-3">
          <h3 className="text-sm font-bold leading-tight text-app-text">{project.name}</h3>
          <span
            className="flex-shrink-0 rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white"
            style={{ background: pc }}
          >
            {PRIORITY_LABEL[project.priority]}
          </span>
        </div>

        {project.description && (
          <p className="mb-3 line-clamp-2 text-xs text-app-muted">{project.description}</p>
        )}

        <div className="grid grid-cols-2 gap-x-3 gap-y-2 text-xs">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-app-muted">Owner</p>
            <p className="text-app-text">{project.accountable || '—'}</p>
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-app-muted">Doer</p>
            <p className="text-app-text">{project.responsible || '—'}</p>
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-app-muted">Start</p>
            <p className="text-app-text">{fmtDate(project.startDate)}</p>
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-app-muted">Target</p>
            <p className="text-app-text">{fmtDate(project.targetDate)}</p>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <span
            className="inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-white"
            style={{ background: sc }}
          >
            {STATUS_LABEL[project.status]}
          </span>
          <button
            onClick={() => setExpanded(e => !e)}
            className="flex items-center gap-1 border-none bg-transparent text-[11px] font-medium text-app-muted transition-colors hover:text-app-text"
          >
            {expanded ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />}
            {expanded ? 'Less' : 'More'}
          </button>
        </div>

        {expanded && (
          <div className="mt-3 border-t border-gray-100 pt-3 text-xs">
            {project.notes && (
              <div className="mb-3">
                <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-app-muted">Notes</p>
                <p className="whitespace-pre-wrap text-app-text">{project.notes}</p>
              </div>
            )}
            {project.mondayUrl && !CLIENT_CONFIG.demoMode && (
              <a
                href={project.mondayUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-medium"
                style={{ color: CLIENT_CONFIG.primaryColor }}
              >
                Open in Monday <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function ViewShell({ children }: { children: React.ReactNode }) {
  return <div className="p-4 sm:p-6 lg:p-8">{children}</div>;
}

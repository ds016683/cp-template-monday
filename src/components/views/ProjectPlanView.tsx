import { useBoard } from '../../hooks/useBoard';
import { CLIENT_CONFIG } from '../../config/CLIENT_CONFIG';
import { fmtDate, PRIORITY_LABEL, priorityColor, STATUS_LABEL, statusColor } from '../../lib/format';
import type { Project } from '../../lib/types';

export function ProjectPlanView() {
  const { data, loading, error } = useBoard();

  if (loading) return <ViewShell><LoadingState /></ViewShell>;
  if (error)   return <ViewShell><ErrorState msg={error} /></ViewShell>;
  if (!data)   return null;

  const groupedByPhase = new Map<string, Project[]>();
  for (const phase of data.phases) groupedByPhase.set(phase.label, []);
  for (const p of data.projects) {
    if (!groupedByPhase.has(p.phase)) groupedByPhase.set(p.phase, []);
    groupedByPhase.get(p.phase)!.push(p);
  }

  return (
    <ViewShell>
      <div className="mb-6">
        <h1 className="text-2xl font-bold" style={{ color: CLIENT_CONFIG.primaryColor }}>
          Project Plan
        </h1>
        <p className="mt-1 text-sm text-app-muted">
          {data.projects.length} projects across {data.phases.length} phases
          {data.source === 'demo' && <span className="ml-2 rounded bg-amber-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-700">Demo data</span>}
        </p>
      </div>

      <div className="space-y-8">
        {Array.from(groupedByPhase.entries()).map(([phase, projects]) => (
          <section key={phase}>
            <h2
              className="mb-3 inline-block rounded-md px-3 py-1.5 text-sm font-bold"
              style={{ background: CLIENT_CONFIG.primaryColor, color: '#fff' }}
            >
              {phase}
            </h2>
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
              <table className="w-full text-sm">
                <thead style={{ background: '#F7F9FC' }}>
                  <tr className="text-left text-[11px] uppercase tracking-wider text-app-muted">
                    <th className="px-4 py-3">Project</th>
                    <th className="px-4 py-3">Owner</th>
                    <th className="px-4 py-3">Doer</th>
                    <th className="px-4 py-3">Start</th>
                    <th className="px-4 py-3">Target</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Priority</th>
                  </tr>
                </thead>
                <tbody>
                  {projects.length === 0 && (
                    <tr><td colSpan={7} className="px-4 py-6 text-center text-xs text-app-muted">No projects in this phase.</td></tr>
                  )}
                  {projects.map(p => (
                    <tr key={p.id} className="border-t border-gray-100 hover:bg-th-light-blue-bg/50">
                      <td className="px-4 py-3">
                        <p className="font-semibold text-app-text">{p.name}</p>
                        {p.description && <p className="mt-0.5 line-clamp-2 text-xs text-app-muted">{p.description}</p>}
                      </td>
                      <td className="px-4 py-3 text-app-text">{p.accountable || '—'}</td>
                      <td className="px-4 py-3 text-app-text">{p.responsible || '—'}</td>
                      <td className="px-4 py-3 text-app-text">{fmtDate(p.startDate)}</td>
                      <td className="px-4 py-3 text-app-text">{fmtDate(p.targetDate)}</td>
                      <td className="px-4 py-3">
                        <span
                          className="inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-white"
                          style={{ background: statusColor(p.status) }}
                        >
                          {STATUS_LABEL[p.status]}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className="inline-block rounded px-2 py-0.5 text-[11px] font-semibold text-white"
                          style={{ background: priorityColor(p.priority) }}
                        >
                          {PRIORITY_LABEL[p.priority]}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}
      </div>
    </ViewShell>
  );
}

function ViewShell({ children }: { children: React.ReactNode }) {
  return <div className="p-4 sm:p-6 lg:p-8">{children}</div>;
}

function LoadingState() {
  return <div className="flex h-64 items-center justify-center text-sm text-app-muted">Loading…</div>;
}

function ErrorState({ msg }: { msg: string }) {
  return (
    <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
      <p className="font-semibold">Failed to load board</p>
      <p className="mt-1 text-xs">{msg}</p>
    </div>
  );
}

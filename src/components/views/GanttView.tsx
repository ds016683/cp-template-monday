import { useMemo } from 'react';
import { useBoard } from '../../hooks/useBoard';
import { CLIENT_CONFIG } from '../../config/CLIENT_CONFIG';
import { fmtDate, statusColor, STATUS_LABEL } from '../../lib/format';
import type { Project } from '../../lib/types';

const DAY = 24 * 60 * 60 * 1000;
const ROW_H = 36;
const HEADER_H = 56;
const PHASE_GAP = 12;

export function GanttView() {
  const { data, loading, error } = useBoard();

  const span = useMemo(() => {
    if (!data) return null;
    const dated = data.projects.filter(p => p.startDate || p.targetDate);
    if (dated.length === 0) return null;
    let min = Infinity, max = -Infinity;
    for (const p of dated) {
      const s = p.startDate ? new Date(p.startDate).getTime() : null;
      const t = p.targetDate ? new Date(p.targetDate).getTime() : null;
      if (s && s < min) min = s;
      if (t && t > max) max = t;
      if (s && s > max) max = s;
      if (t && t < min) min = t;
    }
    if (!Number.isFinite(min) || !Number.isFinite(max)) return null;
    // pad 7 days each side
    min -= 7 * DAY;
    max += 7 * DAY;
    return { min, max };
  }, [data]);

  if (loading) return <ViewShell><div className="flex h-64 items-center justify-center text-sm text-app-muted">Loading…</div></ViewShell>;
  if (error)   return <ViewShell><div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</div></ViewShell>;
  if (!data)   return null;
  if (!span)   return <ViewShell><div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-700">No dated projects to chart.</div></ViewShell>;

  const totalMs = span.max - span.min;
  const totalDays = Math.ceil(totalMs / DAY);
  const widthPx = Math.max(900, totalDays * 8); // ~8px/day, min 900

  // Build month ticks
  const months: { label: string; left: number }[] = [];
  {
    const start = new Date(span.min);
    let cursor = new Date(start.getFullYear(), start.getMonth(), 1);
    while (cursor.getTime() < span.max) {
      const left = ((cursor.getTime() - span.min) / totalMs) * widthPx;
      months.push({
        label: cursor.toLocaleDateString('en-US', { month: 'short', year: '2-digit' }),
        left,
      });
      cursor = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1);
    }
  }

  // Group projects by phase, preserve phase order from data.phases
  const phaseGroups = data.phases.map(ph => ({
    phase: ph.label,
    projects: data.projects.filter(p => p.phase === ph.label),
  })).filter(g => g.projects.length > 0);

  // Add any orphan phases (in case Monday returns items in groups not listed)
  for (const p of data.projects) {
    if (!phaseGroups.find(g => g.phase === p.phase)) {
      phaseGroups.push({ phase: p.phase, projects: data.projects.filter(x => x.phase === p.phase) });
    }
  }

  let y = HEADER_H;
  const rows: { proj: Project; y: number }[] = [];
  const phaseLabels: { label: string; y: number }[] = [];
  for (const g of phaseGroups) {
    phaseLabels.push({ label: g.phase, y });
    y += 26;
    for (const p of g.projects) {
      rows.push({ proj: p, y });
      y += ROW_H;
    }
    y += PHASE_GAP;
  }
  const totalH = y + 20;

  return (
    <ViewShell>
      <div className="mb-6">
        <h1 className="text-2xl font-bold" style={{ color: CLIENT_CONFIG.primaryColor }}>
          Gantt Chart
        </h1>
        <p className="mt-1 text-sm text-app-muted">
          {data.projects.length} projects · {fmtDate(new Date(span.min).toISOString())} – {fmtDate(new Date(span.max).toISOString())}
          {data.source === 'demo' && <span className="ml-2 rounded bg-amber-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-700">Demo data</span>}
        </p>
      </div>

      <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="flex">
          {/* Left fixed column */}
          <div className="flex-shrink-0 border-r border-gray-200 bg-app-bg" style={{ width: 260 }}>
            <div style={{ height: HEADER_H }} className="border-b border-gray-200 px-4 pt-4 text-[11px] font-bold uppercase tracking-wider text-app-muted">
              Project
            </div>
            <div style={{ height: totalH - HEADER_H, position: 'relative' }}>
              {phaseLabels.map(pl => (
                <div
                  key={pl.label}
                  className="absolute left-0 right-0 px-3 py-1 text-[10px] font-bold uppercase tracking-widest"
                  style={{ top: pl.y - HEADER_H, color: CLIENT_CONFIG.primaryColor, background: '#EEF3F9' }}
                >
                  {pl.label}
                </div>
              ))}
              {rows.map(r => (
                <div
                  key={r.proj.id}
                  className="absolute left-0 right-0 truncate px-4 text-xs text-app-text"
                  style={{ top: r.y - HEADER_H, height: ROW_H, lineHeight: `${ROW_H}px` }}
                  title={r.proj.name}
                >
                  {r.proj.name}
                </div>
              ))}
            </div>
          </div>

          {/* Right scroll area */}
          <div style={{ width: widthPx, position: 'relative', height: totalH }}>
            {/* Header */}
            <div style={{ height: HEADER_H }} className="border-b border-gray-200">
              {months.map((m, i) => (
                <div
                  key={i}
                  className="absolute top-3 text-[11px] font-semibold text-app-muted"
                  style={{ left: m.left + 4 }}
                >
                  {m.label}
                </div>
              ))}
            </div>

            {/* Vertical month gridlines */}
            {months.map((m, i) => (
              <div
                key={`gl-${i}`}
                className="absolute top-0 bottom-0 w-px"
                style={{ left: m.left, background: '#E8EDF2' }}
              />
            ))}

            {/* Phase band backgrounds */}
            {phaseLabels.map(pl => (
              <div
                key={`band-${pl.label}`}
                className="absolute left-0 right-0"
                style={{ top: pl.y, height: 26, background: '#EEF3F9' }}
              />
            ))}

            {/* Bars */}
            {rows.map(r => {
              const start = r.proj.startDate ? new Date(r.proj.startDate).getTime() : null;
              const end   = r.proj.targetDate ? new Date(r.proj.targetDate).getTime() : null;
              if (!start && !end) return null;
              const s = start ?? end!;
              const e = end ?? start!;
              const left = ((s - span.min) / totalMs) * widthPx;
              const width = Math.max(8, ((e - s) / totalMs) * widthPx);
              const color = statusColor(r.proj.status);
              return (
                <div
                  key={`bar-${r.proj.id}`}
                  className="absolute flex items-center rounded-md px-2 text-[11px] font-medium text-white shadow-sm"
                  style={{
                    top: r.y + 6,
                    left,
                    width,
                    height: ROW_H - 12,
                    background: color,
                  }}
                  title={`${r.proj.name} · ${STATUS_LABEL[r.proj.status]} · ${fmtDate(r.proj.startDate)} – ${fmtDate(r.proj.targetDate)}`}
                >
                  <span className="truncate">{r.proj.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </ViewShell>
  );
}

function ViewShell({ children }: { children: React.ReactNode }) {
  return <div className="p-4 sm:p-6 lg:p-8">{children}</div>;
}

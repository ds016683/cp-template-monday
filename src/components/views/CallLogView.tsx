import { CLIENT_CONFIG } from '../../config/CLIENT_CONFIG';
import { fmtDate } from '../../lib/format';
import { DEMO_CALL_LOG } from '../../lib/seed-data';

/**
 * Call Log view — shell for now.
 *
 * Future: this is where Zoom transcript / Otter / Fireflies integration will land.
 * For tonight: render the bundled DEMO_CALL_LOG so the view is non-empty.
 */
export function CallLogView() {
  const entries = DEMO_CALL_LOG;

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold" style={{ color: CLIENT_CONFIG.primaryColor }}>
          Call Log
        </h1>
        <p className="mt-1 text-sm text-app-muted">
          Meeting summaries and action items
          {' '}<span className="rounded bg-amber-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-700">Shell · Zoom integration coming</span>
        </p>
      </div>

      <div className="space-y-4">
        {entries.map(entry => (
          <article key={entry.id} className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-start justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-app-text">{entry.topic}</h2>
                <p className="mt-0.5 text-xs text-app-muted">{fmtDate(entry.date)}</p>
              </div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-app-muted">
                {entry.attendees.length} attendees
              </p>
            </div>

            <div className="mb-3 flex flex-wrap gap-1.5">
              {entry.attendees.map(name => (
                <span key={name} className="rounded-full bg-th-light-blue-bg px-2.5 py-0.5 text-[11px] text-app-text">
                  {name}
                </span>
              ))}
            </div>

            <p className="mb-3 text-sm text-app-text">{entry.summary}</p>

            {entry.actionItems.length > 0 && (
              <div className="rounded-lg bg-app-bg p-3">
                <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-app-muted">
                  Action Items
                </p>
                <ul className="space-y-1.5 text-xs text-app-text">
                  {entry.actionItems.map((a, i) => (
                    <li key={i} className="flex gap-2">
                      <span style={{ color: CLIENT_CONFIG.accentColor }}>→</span>
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </article>
        ))}

        {entries.length === 0 && (
          <div className="rounded-lg border border-dashed border-gray-300 bg-white p-8 text-center text-sm text-app-muted">
            No calls logged yet.
          </div>
        )}
      </div>
    </div>
  );
}

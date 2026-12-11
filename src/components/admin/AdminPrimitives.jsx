import CornerDots from '../CornerDots';

export const adminInputClass =
  'w-full px-3.5 py-2.5 rounded-lg border border-border bg-bg text-fg placeholder:text-dim text-sm outline-none focus:border-accent transition-colors';

export const adminTextareaClass =
  'w-full px-3.5 py-2.5 rounded-lg border border-border bg-bg text-fg placeholder:text-dim text-sm outline-none focus:border-accent transition-colors';

export const adminBtnPrimaryClass =
  'inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium bg-fg text-bg hover:opacity-85 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer';

export const adminBtnSecondaryClass =
  'inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border border-border bg-surface text-fg hover:border-dim transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer';

export const adminBtnDangerClass =
  'inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium border border-red-500/30 text-red-500 hover:bg-red-500/10 transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer';

export function AdminPageHeader({ tag, title, description, action }) {
  return (
    <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-dashed border-border pb-6">
      <div>
        {tag && (
          <div className="font-mono text-xs uppercase tracking-widest text-accent mb-2">
            {'// '}
            {tag}
          </div>
        )}
        <h1 className="font-mono text-2xl sm:text-3xl font-bold tracking-tight text-fg uppercase">
          {title}
        </h1>
        {description && (
          <p className="text-sm text-muted mt-1.5">{description}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function AdminStatusBanner({ status }) {
  if (!status?.message) return null;

  const tone =
    status.type === 'error'
      ? 'border-red-500/40 bg-red-500/10 text-red-400'
      : status.type === 'success'
        ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400'
        : 'border-accent/40 bg-accent/10 text-accent';

  return (
    <div
      className={`mb-6 px-4 py-3 rounded-lg border font-mono text-xs tracking-wide ${tone}`}
      role="status"
    >
      {status.message}
    </div>
  );
}

export function AdminCard({ children, className = '', dashed = false }) {
  return (
    <div
      className={`relative p-5 sm:p-6 ${
        dashed
          ? 'border border-dashed border-border bg-surface/40'
          : 'border border-border bg-surface/40'
      } ${className}`}
    >
      {dashed && <CornerDots />}
      {children}
    </div>
  );
}

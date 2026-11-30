import type { ReactNode } from 'react';

type PageHeaderProps = {
  title: string;
  description?: string;
  eyebrow?: string;
  action?: ReactNode;
  meta?: ReactNode;
};

function PageHeader({ title, description, eyebrow = 'Brewly / Administration', action, meta }: PageHeaderProps) {
  return (
    <header className="border-border bg-surface mb-7 overflow-hidden rounded-xl border shadow-lg">
      <div className="p-5 sm:p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          {/* Page information */}
          <div className="min-w-0">
            <div className="mb-2 flex items-center gap-2">
              <span className="bg-accent h-5 w-1 rounded-full" />

              <span className="text-accent text-xs font-semibold tracking-[0.15em] uppercase">{eyebrow}</span>
            </div>

            <h1 className="text-foreground text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>

            {description && <p className="text-foreground/70 mt-1 text-sm leading-relaxed">{description}</p>}
          </div>

          {/* Action */}
          {action && <div className="flex shrink-0 items-center">{action}</div>}
        </div>

        {/* Additional information */}
        {meta && (
          <div className="border-border text-foreground/70 mt-5 flex items-center gap-2 border-t pt-4 text-xs">
            {meta}
          </div>
        )}
      </div>

      {/* Bottom accent */}
      <div className="from-primary via-accent to-secondary h-1 w-full bg-gradient-to-r" />
    </header>
  );
}

export default PageHeader;

import type { ReactNode } from "react";

type WindowFrameProps = {
  title: string;
  children: ReactNode;
  className?: string;
  badge?: ReactNode;
};

/** Decorative app-window frame used by the built-in illustrations. */
export function WindowFrame({ title, children, className, badge }: WindowFrameProps) {
  return (
    <div aria-hidden="true" className={`visual-window ${className ?? ""}`}>
      <div className="flex items-center justify-between gap-3 border-b border-white/[0.06] px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-white/15" />
          <span className="size-2 rounded-full bg-white/10" />
          <span className="size-2 rounded-full bg-accent/70" />
        </div>
        <span
          lang="en"
          translate="no"
          dir="ltr"
          className="truncate font-mono text-[0.65rem] tracking-[0.06em] text-subtle"
        >
          {title}
        </span>
        {badge ?? <span aria-hidden="true" className="w-9" />}
      </div>
      {children}
    </div>
  );
}

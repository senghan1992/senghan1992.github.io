import { ReactNode } from "react";

export function Sheet({
  children,
  className = "",
  id,
  as: Tag = "section",
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  as?: "section" | "div" | "article";
}) {
  return (
    <Tag id={id} className={`border border-rule bg-sheet ${className}`}>
      {children}
    </Tag>
  );
}

export function FigureCaption({
  index,
  children,
}: {
  index: string;
  children: ReactNode;
}) {
  return (
    <figcaption className="figure-label flex flex-wrap items-baseline gap-x-3 gap-y-1 border-t border-rule pt-3">
      <span className="text-ink-2">{index}</span>
      <span>{children}</span>
    </figcaption>
  );
}

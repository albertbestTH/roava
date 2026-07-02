export interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  actionHref?: string;
  actionLabel?: string;
}

export function SectionHeading({ eyebrow, title, actionHref, actionLabel }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <div><p>{eyebrow}</p><h2>{title}</h2></div>
      {actionHref && actionLabel ? <a href={actionHref}>{actionLabel}</a> : null}
    </div>
  );
}

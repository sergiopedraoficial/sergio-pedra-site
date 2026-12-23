interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

export function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <div>
      <h2 className="font-sans text-2xl font-semibold text-foreground">{title}</h2>
      {subtitle && <p className="mt-2 text-lg text-muted">{subtitle}</p>}
    </div>
  );
}

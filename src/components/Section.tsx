export default function Section({
  id,
  index,
  label,
  title,
  intro,
  children,
}: {
  id: string;
  index: string;
  label: string;
  title: React.ReactNode;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="wrap py-16 sm:py-20">
      <header className="mb-10 grid gap-4 sm:mb-14 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <p className="eyebrow flex items-center gap-3" data-layer={`${index} ${label}`} data-kind="text">
            <span className="text-violet">{index}</span>
            <span className="h-px w-8 bg-violet/50" />
            {label}
          </p>
          <h2 data-layer="Heading" data-kind="text" className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
            {title}
          </h2>
        </div>
        {intro && (
          <p className="max-w-sm text-mist lg:text-right" data-layer="Caption" data-kind="text">{intro}</p>
        )}
      </header>
      {children}
    </section>
  );
}

import { PantherMark } from "@/components/brand/PantherMark";
import { Eyebrow } from "@/components/ui/Eyebrow";

interface PageHeaderProps {
  label: string;
  title: string;
  lede?: string;
  children?: React.ReactNode;
}

/** Navy header shared by inner pages, with the panther's stripes sweeping in. */
export function PageHeader({ label, title, lede, children }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <PantherMark
        className="panther-animate pointer-events-none absolute -end-24 bottom-[-12%] w-[46rem] max-w-none text-white/[0.06] max-md:w-[30rem]"
        stripeClassName="panther-stripe"
      />
      <div className="relative mx-auto max-w-7xl px-6 pt-40 pb-20 lg:px-10 lg:pt-48 lg:pb-28">
        <div data-reveal suppressHydrationWarning>
          <Eyebrow tone="light">{label}</Eyebrow>
        </div>
        <h1 data-reveal suppressHydrationWarning style={{ "--delay": "80ms" } as React.CSSProperties} className="display mt-6 max-w-4xl text-5xl sm:text-6xl lg:text-7xl">
          {title}
        </h1>
        {lede && (
          <p data-reveal suppressHydrationWarning style={{ "--delay": "160ms" } as React.CSSProperties} className="mt-8 max-w-2xl text-lg leading-relaxed text-white/70">
            {lede}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}

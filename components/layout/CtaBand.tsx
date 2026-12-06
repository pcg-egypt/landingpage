import { ButtonLink } from "@/components/ui/ButtonLink";

interface CtaBandProps {
  title: string;
  body?: string;
  button: string;
  href: string;
}

export function CtaBand({ title, body, button, href }: CtaBandProps) {
  return (
    <section className="bg-sand">
      <div className="mx-auto grid max-w-7xl items-end gap-10 px-6 py-24 lg:grid-cols-12 lg:px-10 lg:py-32">
        <div className="lg:col-span-8" data-reveal suppressHydrationWarning>
          <h2 className="display text-4xl sm:text-5xl lg:text-6xl">{title}</h2>
          {body && <p className="mt-6 max-w-xl text-lg text-slate">{body}</p>}
        </div>
        <div className="lg:col-span-4 lg:justify-self-end" data-reveal suppressHydrationWarning style={{ "--delay": "120ms" } as React.CSSProperties}>
          <ButtonLink href={href} variant="ink">
            {button}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

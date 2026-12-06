import Link from "next/link";
import { Arrow } from "./Arrow";

const variants = {
  brass: "bg-brass text-ink hover:bg-white",
  ink: "bg-ink text-white hover:bg-brass hover:text-ink",
  ghostLight: "border border-white/30 text-white hover:border-white hover:bg-white hover:text-ink",
  ghostDark: "border border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-white",
} as const;

interface ButtonLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: keyof typeof variants;
  className?: string;
}

export function ButtonLink({ href, children, variant = "brass", className = "" }: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-3 px-6 py-3.5 text-[0.95rem] font-medium transition-colors duration-300 ${variants[variant]} ${className}`}
    >
      {children}
      <Arrow className="h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
    </Link>
  );
}

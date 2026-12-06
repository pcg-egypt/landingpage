import Link from "next/link";
import { PantherMark } from "@/components/brand/PantherMark";

/** Rendered for unknown slugs inside a locale. Bilingual since it can't read the route locale. */
export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-center bg-ink text-white">
      <div className="mx-auto w-full max-w-7xl px-6 pt-32 pb-20 lg:px-10">
        <PantherMark className="panther-animate w-56 text-white/20" stripeClassName="panther-stripe" />
        <p className="eyebrow mt-12 text-brass">404</p>
        <h1 className="display mt-5 text-5xl sm:text-6xl">This page has wandered off.</h1>
        <p className="display mt-3 text-3xl text-white/60" lang="ar" dir="rtl">
          يبدو أن هذه الصفحة قد ضلّت طريقها.
        </p>
        <div className="mt-12 flex gap-6">
          <Link href="/en" className="link-line">
            Back to home
          </Link>
          <Link href="/ar" className="link-line" lang="ar">
            العودة إلى الرئيسية
          </Link>
        </div>
      </div>
    </section>
  );
}

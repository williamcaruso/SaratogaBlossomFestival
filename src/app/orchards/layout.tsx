import Link from "next/link";
import { MotionPrefs } from "@/components/MotionPrefs";
import { OrchardTabs } from "@/components/OrchardTabs";

export default function OrchardsLayout({ children }: { children: React.ReactNode }) {
  return (
    <MotionPrefs>
      <a href="#main" className="skip-link label">
        Skip to the content
      </a>
      <header className="border-b border-rule">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <Link href="/" className="font-display text-[1.02rem] tracking-tight">
            Saratoga Blossom Festival
            <span className="ml-2 hidden text-ink-faint sm:inline">· Virtual Museum</span>
          </Link>
          <Link href="/museum" className="label link pb-0.5 text-ink">
            ← Back to the museum
          </Link>
        </div>
      </header>
      <OrchardTabs />
      <main id="main" tabIndex={-1} className="mx-auto max-w-7xl px-5 pb-28 pt-12 outline-none sm:px-8 sm:pt-16">
        {children}
      </main>
    </MotionPrefs>
  );
}

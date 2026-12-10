import Link from "next/link";
import { ReactNode } from "react";

export default function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <div className="blog-root text-neutral-1 font-prose mx-auto my-0 min-h-screen w-[calc(100%-2rem)] bg-surface-1 pb-16 text-[18px] md:w-page">
      <Link href="/" className="block">
        <header>
          <h1 className="text-neutral-1 mt-6 mb-0 text-4xl font-bold">pdiffley.dev</h1>
          <p className="text-neutral-1 mt-2 text-base">
            Bits, Bytes, and Bops.
          </p>
        </header>
      </Link>
      <main className="mt-12 w-full md:w-page">{children}</main>
    </div>
  );
}

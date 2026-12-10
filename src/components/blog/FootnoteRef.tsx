import { ReactNode } from "react";
import { Link } from "./Link";

interface Props {
  id: string;
  href: string;
  children: ReactNode;
}

export function FootnoteRef({ id, href, children }: Props) {
  return (
    <sup>
      <Link
        href={href}
        id={id}
        className="scroll-mt-12 rounded motion-safe:target:animate-fn-flash motion-reduce:target:bg-yellow-200"
      >
        {children}
      </Link>
    </sup>
  );
}

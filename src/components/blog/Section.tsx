import { ReactNode } from "react";

export function BlogSection({
  id,
  children,
}: {
  id?: string | undefined;
  children: ReactNode;
}) {
  return <section id={id}>{children}</section>;
}

import { ReactNode } from "react";
import { Link } from "@/components/blog/Link";

export default function PostLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <footer className="mt-8 py-8 text-sm">
        I work at <Link href="https://handlewithcare.dev/">Handle with Care</Link>, a 6 person software development co-op. If your team could use some extra support or you just think we're cool and would like to chat,{" "}        
        <Link href="https://calendly.com/phillip-handlewithcare/30min">
          book a call
        </Link>
        !
      </footer>
    </>
  );
}

import Link from "next/link";
import { DateLine } from "./DateLine";
import { Heading3 } from "./Heading3";
import { Paragraph } from "./Paragraph";

interface Props {
  title: string;
  date: string;
  author: string;
  snippet: string;
  slug: string;
}

export function PostSnippet({ title, date, snippet, slug }: Props) {
  return (
    <Link href={`/blog/${slug}/`} className="hover:underline">
      <article>
        <Heading3>{title}</Heading3>
        <DateLine date={date} />
        <Paragraph className="my-4">{snippet}</Paragraph>
      </article>
    </Link>
  );
}

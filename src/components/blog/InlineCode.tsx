import { RawCode, Inline, highlight } from "codehike/code";

export async function InlineMdxCode({ codeblock }: { codeblock: RawCode }) {
  const highlighted = await highlight(codeblock, "dracula");
  return <Inline code={highlighted} />;
}

export async function InlineCode({ children }: { children: string }) {
  const highlighted = await highlight(
    { lang: "txt", meta: "", value: children },
    "dracula",
  );
  return (
    <Inline
      className="rounded bg-[#282A36] p-0.5 text-sm"
      code={highlighted}
    />
  );
}

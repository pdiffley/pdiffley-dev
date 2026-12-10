import { Heading2 } from "@/components/blog/Heading2";
import { Link } from "@/components/blog/Link";
import { PostSnippet } from "@/components/blog/PostSnippet";
import { UnderlinedHeading } from "@/components/blog/UnderlinedHeading";
import { getPosts } from "@/posts/posts";

export default function BlogHomePage() {
  return (
    <>
      <section>
        <Heading2>Hi!</Heading2>
        <p>
          I'm Phillip. I build the tricky type of backend systems that need to both run at high scale and not let anything fall between the cracks.
          <br/>
          <br/>
          I'm also one of five engineers at the small software development co-op <Link href="https://handlewithcare.dev">Handle with Care</Link>. We build useful open source projects and help companies build their much more profitable products. If you want to work with engineers who have deep understanding of what they are doing or just think we're cool and want to chat (actually!), <Link href="https://calendly.com/phillip-handlewithcare/30min">give me a ring</Link>!
        </p>
      </section>
      <UnderlinedHeading>Recent Posts</UnderlinedHeading>
      {getPosts().map((post) => (
        <PostSnippet
          key={post.slug}
          slug={post.slug}
          title={post.title}
          author={post.author}
          date={post.date}
          snippet={post.snippet}
        />
      ))}
    </>
  );
}

export const metadata = { title: "Blog" };

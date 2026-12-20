type Post = { id: number; title: string; body: string };

export default function AssessmentCard({ post }: { post: Post }) {
  return (
    <article>
      <h2>{post.title}</h2>
      <p>{post.body}</p>
    </article>
  );
}

export type { Post };

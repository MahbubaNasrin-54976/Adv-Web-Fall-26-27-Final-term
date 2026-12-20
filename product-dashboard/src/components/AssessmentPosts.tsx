"use client";

import { useState } from "react";
import AssessmentCard, { type Post } from "./AssessmentCard";

export default function AssessmentPosts() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function loadData() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=6");
      if (!response.ok) throw new Error("Could not load posts.");
      const data: Post[] = await response.json();
      setPosts(data);
    } catch {
      setError("Could not load posts. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section>
      <h1>Lab Assessment</h1>
      <button type="button" onClick={loadData} disabled={loading}>
        {loading ? "Loading..." : "Load Data"}
      </button>
      {error && <p role="alert">{error}</p>}
      {posts.map((post) => <AssessmentCard key={post.id} post={post} />)}
    </section>
  );
}

import { useEffect, useState } from "react";
import { useSession, signOut } from "next-auth/react";

export default function Dashboard() {
  const [posts, setPosts] = useState([]);
  const [content, setContent] = useState("");
  const [file, setFile] = useState(null);
  const { data: session } = useSession();

  useEffect(() => {
    fetch(process.env.BACKEND_URL + "/api/social/posts/")
      .then((r) => r.json())
      .then(setPosts)
      .catch(() => {});
  }, []);

  async function submit(e) {
    e.preventDefault();
    if (!session) {
      alert("Sign in first");
      return;
    }
    const form = new FormData();
    form.append("content", content);
    if (file) form.append("image", file);

    // NextAuth JWT is session.jwt (not auto-included here). For demo, no token added.
    const res = await fetch(process.env.BACKEND_URL + "/api/social/posts/", {
      method: "POST",
      headers: {
        // backend JWT not provided here since NextAuth JWT exchange requires further wiring
      },
      body: form
    });
    if (res.ok) {
      setContent("");
      setFile(null);
      const p = await res.json();
      setPosts((prev) => [p, ...prev]);
    } else {
      alert("Post failed. Make sure backend server is running and you are authenticated.");
    }
  }

  async function toggleLike(id) {
    await fetch(process.env.BACKEND_URL + "/api/social/posts/" + id + "/like/", { method: "POST" });
    const updated = await fetch(process.env.BACKEND_URL + "/api/social/posts/").then((r) => r.json());
    setPosts(updated);
  }

  return (
    <div style={{ background: "#071021", color: "#e2e8f0", minHeight: "100vh", padding: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h1>Feed</h1>
        {session?.user ? (
          <div>{session.user.email} <button onClick={() => signOut()}>Sign out</button></div>
        ) : (
          <a href="/auth/signin">Sign in</a>
        )}
      </div>

      <form onSubmit={submit}>
        <textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Write a post..." /><br/>
        <input type="file" onChange={(e) => setFile(e.target.files[0])} /><br/>
        <button type="submit">Post</button>
      </form>

      {posts.map((p) => (
        <div key={p.id} style={{ border: "1px solid #333", padding: 10, margin: 10 }}>
          <strong>{p.author}</strong>
          <p>{p.content}</p>
          {p.image && <img src={process.env.BACKEND_URL + p.image} style={{ maxWidth: 300 }} alt="post" />}
          <div><small>{p.likes_count} likes • {p.comments.length} comments</small></div>
          <button onClick={() => toggleLike(p.id)}>Like</button>
        </div>
      ))}
    </div>
  );
}

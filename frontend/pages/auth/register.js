import { useState } from "react";
import { useRouter } from "next/router";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const router = useRouter();

  async function submit(e) {
    e.preventDefault();
    const res = await fetch(process.env.BACKEND_URL + "/api/users/register/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, username })
    });
    if (res.ok) {
      const data = await res.json();
      alert("Registered. Save this token: " + data.token);
      router.push("/auth/signin");
    } else {
      const err = await res.json();
      alert("Error: " + (err.detail || "registration failed"));
    }
  }

  return (
    <div style={{ background: "#0b1220", color: "#e2e8f0", minHeight: "100vh", padding: 20 }}>
      <h2>Register</h2>
      <form onSubmit={submit}>
        <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Username" /><br/>
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required /><br/>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" required /><br/>
        <button type="submit">Register</button>
      </form>
    </div>
  );
}

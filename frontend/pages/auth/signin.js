import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/router";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");
  const router = useRouter();

  async function submit(e) {
    e.preventDefault();
    const res = await signIn("credentials", { redirect: false, email, token });
    if (res?.ok) router.push("/dashboard");
    else alert("Invalid credentials");
  }

  return (
    <div style={{ background: "#0b1220", color: "#e2e8f0", minHeight: "100vh", padding: 20 }}>
      <h2>Sign in (email + token)</h2>
      <form onSubmit={submit}>
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required /><br/>
        <input value={token} onChange={(e) => setToken(e.target.value)} placeholder="Token" required /><br/>
        <button type="submit">Sign in</button>
      </form>
      <p><a href="/auth/register">Register</a> if you don't have an account</p>
    </div>
  );
}

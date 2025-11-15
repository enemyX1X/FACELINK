'use client'
import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter, useSearchParams } from 'next/navigation'
export default function SignIn(){ 
  const [email,setEmail]=useState('')
  const [token,setToken]=useState('')
  const router = useRouter()
  const params = useSearchParams()
  async function submit(e){ 
    e.preventDefault()
    const res = await signIn('credentials',{ redirect:false, email, token })
    if(res?.ok) router.push(params.get('callbackUrl') || '/dashboard')
    else alert('Invalid credentials')
  }
  return (<div style={{padding:20, background:'#0f172a', color:'#e2e8f0', minHeight:'100vh'}}>
    <h2>Sign in (email + token)</h2>
    <form onSubmit={submit}><input style={{padding:8, margin:6}} type='email' placeholder='Email' value={email} onChange={e=>setEmail(e.target.value)} required />
    <br/><input style={{padding:8, margin:6}} placeholder='Token' value={token} onChange={e=>setToken(e.target.value)} required />
    <br/><button style={{padding:8, margin:6}} type='submit'>Sign in</button></form>
  </div>)
}

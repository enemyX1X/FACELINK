'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
export default function Register(){
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [username,setUsername]=useState('')
  const router = useRouter()
  async function submit(e){
    e.preventDefault()
    const res = await fetch(process.env.BACKEND_URL + '/api/users/register/', {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({email, password, username})
    })
    if(res.ok){
      const data = await res.json()
      alert('Registered. Your token: ' + data.token + '\nSave this token; use it to sign in.')
      router.push('/auth/signin')
    } else {
      const err = await res.json()
      alert('Error: ' + (err.detail || 'registration failed'))
    }
  }
  return (<div style={{padding:20, color:'#e2e8f0', background:'#0b1220', minHeight:'100vh'}}>
    <h2>Register</h2>
    <form onSubmit={submit}>
      <input style={{padding:8, margin:6}} placeholder='Username' value={username} onChange={e=>setUsername(e.target.value)} />
      <br/>
      <input style={{padding:8, margin:6}} type='email' placeholder='Email' value={email} onChange={e=>setEmail(e.target.value)} required />
      <br/>
      <input style={{padding:8, margin:6}} type='password' placeholder='Password' value={password} onChange={e=>setPassword(e.target.value)} required />
      <br/>
      <button style={{padding:8, margin:6}} type='submit'>Register</button>
    </form>
  </div>)
}

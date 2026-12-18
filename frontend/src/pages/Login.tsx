import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Icon from '../components/Icon'
import { setSession } from '../lib/store'

export default function Login() {
  const nav = useNavigate()
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')

  const enter = (role: 'admin' | 'user', who?: string) => {
    setSession({ name: who || (role === 'admin' ? 'Admin' : 'Guest'), role })
    nav(role === 'admin' ? '/dashboard' : '/shop')
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const who = mode === 'register' ? name : email.split('@')[0]
    enter(email.toLowerCase().startsWith('admin') ? 'admin' : 'user', who)
  }

  return (
    <section className="auth">
      <div className="auth-art" aria-hidden="true">
        <img src="/img/login.webp" srcSet="/img/login-700.webp 700w, /img/login.webp 1200w" sizes="50vw" alt="" />
        <div className="auth-quote">
          <strong>"Hi Thomasinians!"</strong>
          <span>One account for appointments, reservations and SMS updates.</span>
        </div>
      </div>
      <div className="auth-panel">
        <div className="auth-card">
          <Link to="/" className="brand"><img src="/img/logo.webp" alt="" width="40" height="36" /><span><strong>Sto. Tomas</strong><small>Health Center</small></span></Link>
          <div className="seg" role="tablist">
            <button role="tab" aria-selected={mode === 'login'} className={mode === 'login' ? 'is-active' : ''} onClick={() => setMode('login')}>Log in</button>
            <button role="tab" aria-selected={mode === 'register'} className={mode === 'register' ? 'is-active' : ''} onClick={() => setMode('register')}>Register</button>
          </div>
          <h1>{mode === 'login' ? 'Welcome back' : 'Create your account'}</h1>
          <form className="form" onSubmit={submit}>
            {mode === 'register' && <label>Full name<input required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></label>}
            <label>Email<input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" /></label>
            <label>Password<input required type="password" minLength={4} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} /></label>
            {mode === 'register' && <label>Confirm password<input required type="password" minLength={4} autoComplete="new-password" /></label>}
            <button className="btn btn-primary btn-block btn-lg" type="submit">{mode === 'login' ? 'Log in' : 'Register now'}</button>
          </form>
          <div className="demo-box">
            <p><Icon name="alert" size={16} /> <strong>Demo mode.</strong> This static site has no real accounts. Any email works. Use an email starting with "admin" to open the dashboard.</p>
            <div className="demo-btns">
              <button className="btn btn-ghost btn-sm" onClick={() => enter('admin')}>Open admin demo</button>
              <button className="btn btn-ghost btn-sm" onClick={() => enter('user')}>Continue as guest</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

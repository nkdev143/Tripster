import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Login() {
  const { login, signup } = useAuth()
  const navigate = useNavigate()
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ name: '', email: '', password: '' })

  const submit = (e) => {
    e.preventDefault()
    if (mode === 'login') login(form.email)
    else signup(form.name, form.email)
    navigate('/dashboard')
  }

  return (
    <div className="auth-page">
      <div className="auth-card card">
        <div className="auth-tabs">
          <button className={mode === 'login' ? 'active' : ''} onClick={() => setMode('login')}>Login</button>
          <button className={mode === 'signup' ? 'active' : ''} onClick={() => setMode('signup')}>Sign Up</button>
        </div>
        <form onSubmit={submit} className="auth-form">
          {mode === 'signup' && (
            <>
              <label>Full Name</label>
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Jordan Lee" />
            </>
          )}
          <label>Email</label>
          <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="jordan@email.com" />
          <label>Password</label>
          <input type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="••••••••" />
          <button className="btn btn-primary btn-block" type="submit">
            {mode === 'login' ? 'Login' : 'Create Account'}
          </button>
        </form>
        <p className="auth-note">This is a demo login — no real account is created.</p>
      </div>

      <style>{`
        .auth-page { min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 120px 20px 60px; background: var(--bg-alt); }
        .auth-card { padding: 36px; width: 100%; max-width: 400px; }
        .auth-tabs { display: flex; gap: 8px; margin-bottom: 24px; }
        .auth-tabs button { flex: 1; padding: 11px; border-radius: 999px; border: 1px solid var(--line); background: var(--bg-alt); font-weight: 600; font-size: 13.5px; color: var(--text-muted); }
        .auth-tabs button.active { background: var(--teal-900); color: #fff; border-color: var(--teal-900); }
        .auth-form { display: flex; flex-direction: column; gap: 6px; }
        .auth-form label { font-size: 13px; font-weight: 600; margin-top: 12px; }
        .auth-form input { padding: 12px 14px; border-radius: var(--radius-sm); border: 1px solid var(--line); background: var(--bg-alt); color: var(--text); font-size: 14px; }
        .auth-form button.btn-block { margin-top: 22px; }
        .auth-note { text-align: center; font-size: 12px; color: var(--text-muted); margin-top: 16px; }
      `}</style>
    </div>
  )
}

import { useState } from 'react'
import { request } from './api.js'

function Auth({ onLogin }) {
  const [mode, setMode] = useState('login')
  const [error, setError] = useState('')
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    department: '',
    studentId: '',
  })

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const path = mode === 'login' ? '/auth/login' : '/auth/register'
      const body =
        mode === 'login'
          ? { email: form.email, password: form.password }
          : form
      const data = await request(path, {
        method: 'POST',
        body: JSON.stringify(body),
      })
      onLogin(data)
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="auth-page">
      <form className="auth-box" onSubmit={submit}>
        <h2>MY CAMPUS</h2>
        <p className="auth-sub">
          {mode === 'login' ? 'Login to your account' : 'Create a student account'}
        </p>

        {mode === 'register' && (
          <>
            <input name="name" placeholder="Full name" value={form.name} onChange={change} required />
            <input name="department" placeholder="Department (e.g. CSE-AI)" value={form.department} onChange={change} />
            <input name="studentId" placeholder="Student ID" value={form.studentId} onChange={change} />
          </>
        )}

        <input name="email" type="email" placeholder="Email" value={form.email} onChange={change} required />
        <input name="password" type="password" placeholder="Password (min 6 characters)" value={form.password} onChange={change} required />

        {error && <p className="auth-error">{error}</p>}

        <button type="submit" className="auth-btn">
          {mode === 'login' ? 'Login' : 'Register'}
        </button>

        <p className="auth-switch">
          {mode === 'login' ? 'New here? ' : 'Already have an account? '}
          <span onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
            {mode === 'login' ? 'Register' : 'Login'}
          </span>
        </p>
      </form>
    </div>
  )
}

export default Auth

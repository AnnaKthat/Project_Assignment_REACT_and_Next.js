
'use client'

import { useState } from 'react'
import { createClient } from '../../lib/supabase/client'

export default function RegisterPage() {
  const supabase = createClient()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  async function handleRegister(event) {
    event.preventDefault()

    setMessage('')
    setError('')

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    })

    console.log('User created:', !!data?.user)
    console.log('Session created:', !!data?.session)

    if (error) {
      setError(error.message)
      return
    }

    if (data.user && data.session) {
      setMessage('Registration successful! You can now log in.')
    } else if (data.user) {
      setMessage('Registration received.')
    } else {
      setError('Registration was not completed. Please try again.')
    }
  }

  return (
    <main>
      <h1>Create an account</h1>
      <p>Join JustNotes!</p>

      <form onSubmit={handleRegister}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
          minLength={6}
        />

        <button type="submit">Register</button>
      </form>

      {message && <p>{message}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <p>
        Already have an account?{' '}
        <a href="/login">Login</a>
      </p>
    </main>
  )
}
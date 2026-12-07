
export default function LoginPage() {
  return (
    <main>
      <h1>Login</h1>
      <p>Welcome back to JustNotes!</p>

      <form>
        <input
          type="email"
          placeholder="Email"
          required
        />

        <input
          type="password"
          placeholder="Password"
          required
        />

        <button type="submit">Login</button>
      </form>

      <p>
        Don't have an account?{' '}
        <a href="/register">Register</a>
      </p>
    </main>
  )
}

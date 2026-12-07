
export default function RegisterPage() {
  return (
    <main>
      <h1>Create an account</h1>
      <p>Join JustNotes!</p>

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

        <button type="submit">Register</button>
      </form>

      <p>
        Already have an account?{' '}
        <a href="/login">Login</a>
      </p>
    </main>
  )
}

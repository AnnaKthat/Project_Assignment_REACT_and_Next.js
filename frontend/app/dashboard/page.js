
'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '../../lib/supabase/client'

export default function DashboardPage() {
  const [supabase] = useState(() => createClient())
  const router = useRouter()

  const [user, setUser] = useState(null)
  const [notes, setNotes] = useState([])
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [editingNote, setEditingNote] = useState(null)
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    async function getUserAndNotes() {
      const { data, error } = await supabase.auth.getUser()

      if (error || !data.user) {
        router.push('/login')
        return
      }

      setUser(data.user)
      await fetchNotes(data.user.id)
      setLoading(false)
    }

    getUserAndNotes()
  }, [router, supabase])

  async function fetchNotes(userId) {
    const { data, error } = await supabase
      .from('notes')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })

    if (error) {
      setError(error.message)
      return
    }

    setNotes(data)
  }

  async function handleAddNote(event) {
    event.preventDefault()

    setMessage('')
    setError('')

    const { error } = await supabase
      .from('notes')
      .insert({
        title,
        content,
        user_id: user.id,
      })

    if (error) {
      setError(error.message)
      return
    }

    setTitle('')
    setContent('')
    setMessage('Note added successfully!')

    await fetchNotes(user.id)
  }

  function handleEditClick(note) {
    setEditingNote(note)
    setTitle(note.title)
    setContent(note.content || '')
    setMessage('')
    setError('')
  }

  async function handleUpdateNote(event) {
    event.preventDefault()

    setMessage('')
    setError('')

    const { error } = await supabase
      .from('notes')
      .update({
        title,
        content,
        updated_at: new Date().toISOString(),
      })
      .eq('id', editingNote.id)
      .eq('user_id', user.id)

    if (error) {
      setError(error.message)
      return
    }

    setEditingNote(null)
    setTitle('')
    setContent('')
    setMessage('Note updated successfully!')

    await fetchNotes(user.id)
  }

  async function handleDeleteNote(noteId) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this note?'
    )

    if (!confirmed) {
      return
    }

    setMessage('')
    setError('')

    const { error } = await supabase
      .from('notes')
      .delete()
      .eq('id', noteId)
      .eq('user_id', user.id)

    if (error) {
      setError(error.message)
      return
    }

    if (editingNote?.id === noteId) {
      handleCancelEdit()
    }

    setMessage('Note deleted successfully!')

    await fetchNotes(user.id)
  }

  function handleCancelEdit() {
    setEditingNote(null)
    setTitle('')
    setContent('')
    setMessage('')
    setError('')
  }

  async function handleLogout() {
    await supabase.auth.signOut()
    router.push('/login')
    router.refresh()
  }

  if (loading) {
    return <main><p>Loading...</p></main>
  }

  return (
    <main>
      <h1>Welcome to JustNotes!</h1>

      <p>You are logged in as: {user.email}</p>

      <h2>{editingNote ? 'Edit Note' : 'Create a new note'}</h2>

      <form onSubmit={editingNote ? handleUpdateNote : handleAddNote}>
        <input
          type="text"
          placeholder="Note title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          required
        />

        <textarea
          placeholder="Write your note here..."
          value={content}
          onChange={(event) => setContent(event.target.value)}
          rows={5}
        />

        <button type="submit">
          {editingNote ? 'Save Changes' : 'Add Note'}
        </button>

        {editingNote && (
          <button type="button" onClick={handleCancelEdit}>
            Cancel
          </button>
        )}
      </form>

      {message && <p>{message}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <h2>My Notes</h2>

      {notes.length === 0 ? (
        <p>You don't have any notes yet.</p>
      ) : (
        <div>
          {notes.map((note) => (
            <article key={note.id}>
              <h3>{note.title}</h3>
              <p>{note.content}</p>

              <button onClick={() => handleEditClick(note)}>
                Edit
              </button>

              <button onClick={() => handleDeleteNote(note.id)}>
                Delete
              </button>
            </article>
          ))}
        </div>
      )}

      <button onClick={handleLogout}>Logout</button>
    </main>
  )
}

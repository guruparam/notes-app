"use client"

import { useEffect, useState } from "react"
import { useAuthStore, useNotesStore } from "@/lib/store"
import { notesApi } from "@/lib/api/notes"
import { NoteCard } from "./note-card"
import { EditNoteModal } from "./edit-note-modal"

export function NotesList() {
  const { token } = useAuthStore()
  const { notes, setNotes } = useNotesStore()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [editingNote, setEditingNote] = useState<any>(null)
  const [deleting, setDeleting] = useState<string | null>(null)

  useEffect(() => {
    if (!token) return

    const loadNotes = async () => {
      setLoading(true)
      setError(null)
      try {
        const data = await notesApi.getNotes(token)
        setNotes(data || [])
      } catch (err) {
        console.error("[v0] Failed to load notes:", err)
        setError("Failed to load notes")
      } finally {
        setLoading(false)
      }
    }

    loadNotes()
  }, [token, setNotes])

  const handleDelete = async (noteId: string) => {
    if (!confirm("Are you sure you want to delete this note?")) return
    setDeleting(noteId)
    try {
      await notesApi.deleteNote(noteId, token!)
      setNotes(notes.filter((n) => n._id !== noteId))
    } catch (err) {
      console.error("[v0] Failed to delete note:", err)
      alert("Failed to delete note")
    } finally {
      setDeleting(null)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-border border-t-primary rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading notes...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-12 bg-destructive/10 border border-destructive/20 rounded-lg">
        <p className="text-destructive font-medium mb-2">Error</p>
        <p className="text-destructive/80 text-sm">{error}</p>
      </div>
    )
  }

  if (notes.length === 0) {
    return (
      <div className="text-center py-16 bg-muted rounded-lg border border-border">
        <p className="text-muted-foreground text-lg mb-2">No notes yet</p>
        <p className="text-muted-foreground text-sm">Create your first note to get started!</p>
      </div>
    )
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {notes.map((note) => (
          <NoteCard key={note._id} note={note} onEdit={setEditingNote} onDelete={handleDelete} />
        ))}
      </div>

      {editingNote && (
        <EditNoteModal
          note={editingNote}
          onClose={() => setEditingNote(null)}
          onUpdate={(updated) => {
            setNotes(notes.map((n) => (n._id === updated._id ? { ...n, ...updated } : n)))
            setEditingNote(null)
          }}
        />
      )}
    </>
  )
}
function loadNotes() {
  throw new Error("Function not implemented.")
}


"use client"

import { useState } from "react"
import { useAuthStore, useNotesStore } from "@/lib/store"
import { notesApi } from "@/lib/api/notes"
import { CreateNoteModal } from "./create-note-modal"

export function CreateNoteButton() {
  const [isOpen, setIsOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const { token } = useAuthStore()
  const { notes, setNotes } = useNotesStore()

  const handleCreate = async (title: string, content: string) => {
    setLoading(true)
    try {
      const newNote = await notesApi.createNote({ note_title: title, note_content: content }, token!)
      setNotes([newNote, ...notes])
      setIsOpen(false)
    } catch (err) {
      console.error("Failed to create note:", err)
      alert("Failed to create note")
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="px-6 py-2 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 transition-colors"
      >
        + New Note
      </button>

      {isOpen && <CreateNoteModal isLoading={loading} onClose={() => setIsOpen(false)} onCreate={handleCreate} />}
    </>
  )
}

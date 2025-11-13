"use client"

import type React from "react"
import { useState } from "react"
import { useAuthStore } from "@/lib/store"
import { notesApi } from "@/lib/api/notes"

interface Note {
  _id: string
  note_title: string
  note_content: string
}

export function EditNoteModal({
  note,
  onClose,
  onUpdate,
}: { note: Note; onClose: () => void; onUpdate: (note: Note) => void }) {
  const { token } = useAuthStore()
  const [title, setTitle] = useState(note.note_title)
  const [content, setContent] = useState(note.note_content)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({ title: "", content: "" })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const newErrors = { title: "", content: "" }

    if (!title.trim()) newErrors.title = "Title is required"
    if (!content.trim()) newErrors.content = "Content is required"

    if (newErrors.title || newErrors.content) {
      setErrors(newErrors)
      return
    }

    setLoading(true)
    try {
      const updated = await notesApi.updateNote(note._id, { note_title: title, note_content: content }, token!)
      onUpdate(updated)
      onClose()
    } catch (err) {
      console.error("Failed to update note:", err)
      alert("Failed to update note")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-card rounded-lg shadow-xl w-full max-w-lg border border-border">
        <div className="p-6 border-b border-border flex justify-between items-center">
          <h2 className="text-2xl font-bold text-foreground">Edit Note</h2>
          <button onClick={onClose} disabled={loading} className="text-muted-foreground hover:text-foreground text-xl">
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value)
                if (errors.title) setErrors({ ...errors, title: "" })
              }}
              disabled={loading}
              className={`w-full px-4 py-2 bg-background border rounded-lg focus:ring-2 focus:ring-primary transition-all ${
                errors.title ? "border-destructive" : "border-border"
              }`}
            />
            {errors.title && <p className="text-destructive text-sm mt-1">{errors.title}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Content</label>
            <textarea
              value={content}
              onChange={(e) => {
                setContent(e.target.value)
                if (errors.content) setErrors({ ...errors, content: "" })
              }}
              disabled={loading}
              className={`w-full px-4 py-2 bg-background border rounded-lg focus:ring-2 focus:ring-primary transition-all resize-none h-40 ${
                errors.content ? "border-destructive" : "border-border"
              }`}
            />
            {errors.content && <p className="text-destructive text-sm mt-1">{errors.content}</p>}
          </div>

          <div className="flex gap-3 justify-end">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="px-4 py-2 text-foreground hover:bg-muted rounded-lg transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50"
            >
              {loading ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

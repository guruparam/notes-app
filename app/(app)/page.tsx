"use client"

import { useEffect, useState } from "react"
import { useAuthStore } from "@/lib/store"
import { NotesList } from "@/components/notes/notes-list"
import { CreateNoteButton } from "@/components/notes/create-note-button"
import { AppHeader } from "@/components/layout/app-header"

export default function HomePage() {
  const { token, user } = useAuthStore()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted || !token) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-border border-t-primary rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <AppHeader />
      <main className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-start md:items-center mb-8 gap-4 flex-col md:flex-row">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2">My Notes</h1>
            <p className="text-muted-foreground text-lg">Organize and manage your thoughts</p>
          </div>
          <CreateNoteButton />
        </div>
        <NotesList />
      </main>
    </div>
  )
}

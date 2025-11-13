"use client"

interface Note {
  _id: string
  note_title: string
  note_content: string
  last_update: string
}

export function NoteCard({
  note,
  onEdit,
  onDelete,
}: { note: Note; onEdit: (note: Note) => void; onDelete: (id: string) => void }) {
  const updatedDate = new Date(note.last_update).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  })
console.log(note)
console.log(' note_id:', note._id);
  return (
    <div className="group bg-card border border-border rounded-lg p-5 hover:shadow-md transition-all hover:border-primary/50">
      <div className="mb-3">
        <h3 className="font-semibold text-lg text-foreground mb-1 line-clamp-2">{note.note_title}</h3>
        <p className="text-sm text-muted-foreground">{updatedDate}</p>
      </div>
      <p className="text-foreground/80 text-sm mb-4 line-clamp-3 break-words">{note.note_content}</p>

      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => onEdit(note)}
          className="flex-1 px-3 py-2 text-sm bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors font-medium"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(note._id)}
          className="flex-1 px-3 py-2 text-sm bg-destructive/10 text-destructive rounded hover:bg-destructive/20 transition-colors font-medium"
        >
          Delete
        </button>
      </div>
    </div>
  )
}

const NOTE_LABELS = ["آغاز", "قلب", "ماندگار"];

// details.notes is optional in the api: renders nothing when it's missing
export default function ProductNotes({notes}:{notes?:string[]}) {
  if (!notes || notes.length === 0) return null;

  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-xl font-bold">از اولین نَفَس تا آخرین نت</h2>
      <ul className="grid grid-cols-3 gap-3 max-md:grid-cols-1">
        {notes.slice(0, 3).map((note, idx) => (
          <li key={note} className="flex flex-col gap-1 rounded-[16px] border border-light-border bg-light-surface px-4 py-3 max-md:flex-row max-md:items-center max-md:gap-3">
            <span className="text-sm font-bold">{NOTE_LABELS[idx]}</span>
            <span className="text-xs text-light-muted-foreground">{note}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

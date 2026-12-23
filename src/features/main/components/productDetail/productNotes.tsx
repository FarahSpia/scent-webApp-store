import type { productNotes } from "../../types/product.type";

const NOTE_LABELS = ["آغاز", "قلب", "ماندگار"];

// details.notes is optional in the api: renders nothing when it's missing
export default function ProductNotes({ notes }: { notes?: productNotes | string[] }) {
  const items: { label: string; value: string }[] = Array.isArray(notes)
    ? notes.slice(0, 3).map((note, idx) => ({
        label: NOTE_LABELS[idx],
        value: note,
      }))
    : notes
      ? [
          { label: "آغاز", value: notes.top?.join("، ") ?? "" },
          { label: "قلب", value: notes.middle?.join("، ") ?? "" },
          { label: "ماندگار", value: notes.base?.join("، ") ?? "" },
        ].filter((item) => item.value.length > 0)
      : [];

  if (items.length === 0) return null;

  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-xl font-bold">از اولین نَفَس تا آخرین نت</h2>
      <ul className="grid grid-cols-3 gap-3 max-md:grid-cols-1">
        {items.map((item) => (
          <li
            key={item.label}
            className="flex flex-col gap-1 rounded-[16px] border border-border-subtle bg-surface-subtle px-4 py-3 max-md:flex-row max-md:items-center max-md:gap-3"
          >
            <span className="text-sm font-bold text-ink">{item.label}</span>
            <span className="text-xs text-ink-secondary">{item.value}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

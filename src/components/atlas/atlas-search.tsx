"use client";

/**
 * Search across every entry of the Atlas: names, summaries, equations, paper
 * titles and DOIs. A modal dialog with a combobox, operable from the keyboard.
 */
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { StatusMark } from "@/components/atlas/atlas-status";
import { searchLabs, type LabId } from "@/atlas/labs";
import { searchAtlas, stageMeta, statusMeta } from "@/data/reality-atlas";

export default function AtlasSearch({ open, onClose, onSelect, onLab }: { open: boolean; onClose: () => void; onSelect: (id: string) => void; onLab: (id: LabId) => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const listId = useId();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const labs = useMemo(() => searchLabs(query), [query]);
  const entries = useMemo(() => searchAtlas(query), [query]);
  const results = useMemo(() => [...labs.map((lab) => ({ id: `lab-${lab.id}`, lab, node: null })), ...entries.map((node) => ({ id: node.id, lab: null, node }))], [labs, entries]);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (open && !element.open) {
      element.showModal();
      setQuery("");
      setActive(0);
      input.current?.focus();
    } else if (!open && element.open) {
      element.close();
    }
  }, [open]);

  useEffect(() => setActive(0), [query]);

  const choose = (item: (typeof results)[number]) => {
    // Close first, so focus is back on the page when the exhibit notes where it was opened from.
    onClose();
    if (item.lab) onLab(item.lab.id);
    else onSelect(item.node.id);
  };

  return (
    <dialog
      ref={dialog}
      className="atlas-dialog atlas-search"
      aria-label="Search the Atlas"
      onClose={onClose}
      onClick={(event) => { if (event.target === dialog.current) onClose(); }}
    >
      <div className="atlas-search-box">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <circle cx="8" cy="8" r="5.25" stroke="currentColor" strokeWidth="1.4" />
          <path d="M12 12l4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
        <input
          ref={input}
          type="search"
          role="combobox"
          aria-expanded={results.length > 0}
          aria-controls={listId}
          aria-activedescendant={results[active] ? `${listId}-${results[active].id}` : undefined}
          aria-autocomplete="list"
          autoComplete="off"
          spellCheck={false}
          placeholder="Search entries, equations, papers, DOIs"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown") {
              event.preventDefault();
              setActive((value) => Math.min(results.length - 1, value + 1));
            } else if (event.key === "ArrowUp") {
              event.preventDefault();
              setActive((value) => Math.max(0, value - 1));
            } else if (event.key === "Enter" && results[active]) {
              event.preventDefault();
              choose(results[active]);
            }
          }}
        />
        <button type="button" className="atlas-dialog-close" onClick={onClose}>Close</button>
      </div>
      <p className="atlas-search-status" aria-live="polite">
        {query.trim() ? (results.length ? [labs.length ? `${labs.length} to work by hand` : "", entries.length ? `${entries.length} ${entries.length === 1 ? "entry" : "entries"}` : ""].filter(Boolean).join(" · ") : "No entry matches. Try a shorter word, a symbol name or a DOI.") : "Type to search. Arrow keys move, Enter opens."}
      </p>
      <ul id={listId} role="listbox" aria-label="Matching entries" className="atlas-search-results">
        {results.map((item, index) => (
          <li
            key={item.id}
            id={`${listId}-${item.id}`}
            role="option"
            aria-selected={index === active}
            onMouseEnter={() => setActive(index)}
            onClick={() => choose(item)}
          >
            {item.lab ? <span className="atlas-lab-mark" aria-hidden="true" /> : <StatusMark status={item.node.status} />}
            <span className="atlas-search-text">
              <strong>{item.lab ? item.lab.title : item.node.label}</strong>
              <span>{item.lab ? item.lab.line : item.node.summary}</span>
            </span>
            <span className="atlas-search-meta">{item.lab ? "Work it by hand" : `${stageMeta[item.node.stage].label} · ${statusMeta[item.node.status].label}`}</span>
          </li>
        ))}
      </ul>
    </dialog>
  );
}

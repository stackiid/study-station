import {
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { useClickOutside } from "../../hooks/useClickOutside";
import { cx } from "../../utils/helpers";
import { normalizeSearchText } from "../../utils/search";
import type { YoutuberCategory } from "../../utils/youtuberCategories";

interface YoutuberCategoryFilterProps {
  categories: YoutuberCategory[];
  active: string | null;
  onChange: (categoryId: string | null) => void;
  totalCount: number;
}

export function YoutuberCategoryFilter({
  categories,
  active,
  onChange,
  totalCount,
}: YoutuberCategoryFilterProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [index, setIndex] = useState(0);
  const container = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const listId = useId();
  const options = [
    { id: "", name: "All categories", count: totalCount },
    ...categories,
  ];
  const selected = Math.max(
    0,
    options.findIndex((item) => item.id === (active ?? "")),
  );
  const current = options[selected];
  const term = open ? normalizeSearchText(search) : "";
  const matches = term
    ? categories.filter((item) => normalizeSearchText(item.name).includes(term))
    : options;

  useClickOutside(container, () => setOpen(false), open);

  // Keep the menu above the on-screen keyboard on short displays.
  useLayoutEffect(() => {
    if (!open) return;
    const viewport = window.visualViewport;
    function fitMenu() {
      if (!list.current || !viewport) return;
      // A soft keyboard can shrink the visual viewport without changing CSS units.
      list.current.style.maxHeight = `min(16.5rem, ${Math.round(viewport.height * 0.36)}px)`;
      const bottom = list.current.getBoundingClientRect().bottom;
      const overflow = bottom + 20 - viewport.height - viewport.offsetTop;
      if (overflow > 0) window.scrollBy({ top: overflow, behavior: "instant" });
    }
    fitMenu();
    viewport?.addEventListener("resize", fitMenu);
    return () => viewport?.removeEventListener("resize", fitMenu);
  }, [open]);

  useLayoutEffect(() => {
    if (!open) return;
    list.current?.children[index]?.scrollIntoView({
      block: "nearest",
      behavior: "instant",
    });
  }, [open, index, search]);

  function showOptions() {
    setSearch("");
    setIndex(selected);
    setOpen(true);
  }

  function close() {
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  }

  function choose(option: YoutuberCategory) {
    if (option.id !== current.id) onChange(option.id || null);
    close();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing) return;
    switch (event.key) {
      case "ArrowDown":
      case "ArrowUp": {
        event.preventDefault();
        const step = event.key === "ArrowDown" ? 1 : -1;
        setIndex(Math.max(0, Math.min(index + step, matches.length - 1)));
        break;
      }
      case "Enter":
        event.preventDefault();
        if (matches[index]) choose(matches[index]);
        break;
      case "Tab":
        setOpen(false);
        break;
      case "Escape":
        event.preventDefault();
        close();
        break;
    }
  }

  return (
    <div
      ref={container}
      className="relative min-w-0 text-left sm:w-64 sm:shrink-0"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        type="button"
        ref={trigger}
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-haspopup="listbox"
        onClick={() => (open ? close() : showOptions())}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            showOptions();
          }
        }}
        className="flex min-h-11 w-full items-center gap-3 rounded-full bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white shadow-soft transition-colors hover:bg-teal-800"
      >
        <i className="fa-solid fa-sliders" aria-hidden="true" />
        <span className="truncate">
          <span className="sr-only">Filter channels by category: </span>
          {current.name}
        </span>
        <i
          className={cx(
            "fa-solid fa-chevron-down ml-auto text-xs transition-transform",
            open && "rotate-180",
          )}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div className="absolute right-0 z-30 mt-2 w-full rounded-2xl border border-ink-900/10 bg-white p-2 shadow-lift sm:w-80">
          <div className="relative flex items-center">
            <i
              className="fa-solid fa-magnifying-glass pointer-events-none absolute left-3 text-sm text-ink-500"
              aria-hidden="true"
            />
            <input
              autoFocus
              autoComplete="off"
              spellCheck={false}
              role="combobox"
              aria-label="Search categories"
              aria-expanded="true"
              aria-autocomplete="list"
              aria-controls={listId}
              aria-activedescendant={
                matches[index] ? `${listId}-${index}` : undefined
              }
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setIndex(0);
              }}
              onKeyDown={handleKeyDown}
              placeholder="Search categories"
              className="w-full rounded-xl border border-teal-200 bg-teal-50/60 py-2.5 pr-3 pl-9 text-base text-ink-900 placeholder:text-ink-500 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20 sm:text-sm"
            />
          </div>
          <ul
            id={listId}
            ref={list}
            role="listbox"
            aria-label="Channel categories"
            className="mt-1.5 max-h-[min(16.5rem,36dvh)] overflow-y-auto overscroll-contain"
            onMouseDown={(event) => event.preventDefault()}
          >
            {matches.map((option, position) => (
              <li
                key={option.id}
                id={`${listId}-${position}`}
                role="option"
                aria-selected={option.id === current.id}
                onClick={() => choose(option)}
                className={cx(
                  "flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-3 text-sm text-ink-700 hover:bg-teal-50 aria-selected:font-bold aria-selected:text-teal-700",
                  position === index && "bg-teal-50",
                )}
              >
                {option.name}
                {option.id === current.id && (
                  <i className="fa-solid fa-check text-xs" aria-hidden="true" />
                )}
                <span className="ml-auto text-xs font-medium text-ink-500 tabular-nums">
                  {option.count}
                </span>
              </li>
            ))}
          </ul>
          {matches.length === 0 && (
            <p role="status" className="px-3 py-4 text-sm text-ink-500">
              No matching categories
            </p>
          )}
        </div>
      )}
    </div>
  );
}

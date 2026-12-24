"use client";

import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { Check, ChevronDown } from "lucide-react";
import { usePopover } from "./usePopover";

const TYPEAHEAD_RESET_MS = 600;

export interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps {
  value: string;
  options: readonly SelectOption[];
  onChange: (value: string) => void;
  id?: string;
  className?: string;
  style?: CSSProperties;
  placeholder?: string;
  "aria-label"?: string;
}

/** Dropdown list in the site's style. Same keys as a native <select>. */
export default function Select({
  value,
  options,
  onChange,
  id,
  className = "form-select",
  style,
  placeholder = "Choisir",
  "aria-label": ariaLabel,
}: SelectProps) {
  const listId = useId();
  const { open, setOpen, rootRef, panelRef } = usePopover();
  const [active, setActive] = useState(0);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const typed = useRef({ text: "", at: 0 });
  const selected = options.findIndex((option) => option.value === value);

  const optionId = (index: number) => `${listId}-${index}`;
  const scrollTo = (index: number, block: ScrollLogicalPosition) =>
    document.getElementById(`${listId}-${index}`)?.scrollIntoView({ block, behavior: "instant" });

  useEffect(() => {
    if (!open || selected < 0) return;
    document
      .getElementById(`${listId}-${selected}`)
      ?.scrollIntoView({ block: "nearest", behavior: "instant" });
  }, [open, selected, listId]);

  const openList = () => {
    setActive(Math.max(selected, 0));
    setOpen(true);
    // Safari does not focus a clicked button, and the keys are read from it
    triggerRef.current?.focus({ preventScroll: true });
  };

  const choose = (index: number) => {
    const option = options[index];
    if (option) onChange(option.value);
    setOpen(false);
  };

  const move = (index: number) => {
    const next = Math.max(0, Math.min(options.length - 1, index));
    setActive(next);
    scrollTo(next, "nearest");
  };

  const typeAhead = (key: string) => {
    const now = Date.now();
    const text = now - typed.current.at < TYPEAHEAD_RESET_MS ? typed.current.text + key : key;
    typed.current = { text, at: now };
    const match = options.findIndex((o) => o.label.toLowerCase().startsWith(text.toLowerCase()));
    if (match < 0) return;
    if (open) move(match);
    else onChange(options[match].value);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const steps: Record<string, number> = {
      ArrowDown: active + 1,
      ArrowUp: active - 1,
      Home: 0,
      End: options.length - 1,
    };
    if (e.key === "Tab") {
      setOpen(false);
      return;
    }
    if (e.key === "Escape") {
      if (!open) return;
      e.stopPropagation();
      setOpen(false);
    } else if (e.key === "Enter" || e.key === " ") {
      if (open) choose(active);
      else openList();
    } else if (e.key in steps) {
      if (open) move(steps[e.key]);
      else openList();
    } else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      typeAhead(e.key);
    } else {
      return;
    }
    e.preventDefault();
  };

  return (
    <div ref={rootRef} className="picker" style={style}>
      <button
        ref={triggerRef}
        type="button"
        id={id}
        role="combobox"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-activedescendant={open ? optionId(active) : undefined}
        className={`${className} picker-trigger`}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
        // Firefox clicks the button when the space key comes back up
        onKeyUp={(e) => e.key === " " && e.preventDefault()}
      >
        <span className={selected < 0 ? "picker-placeholder" : undefined}>
          {options[selected]?.label ?? placeholder}
        </span>
        <ChevronDown className="picker-icon" size={18} aria-hidden="true" />
      </button>

      {open && (
        <div ref={panelRef} popover="manual" className="picker-panel">
          <ul id={listId} role="listbox" aria-label={ariaLabel ?? "Choix"} className="picker-list">
            {options.map((option, index) => (
              <li
                key={option.value}
                id={optionId(index)}
                role="option"
                aria-selected={index === selected}
                className={`picker-option${index === active ? " is-active" : ""}`}
                onPointerMove={() => index !== active && setActive(index)}
                onClick={() => choose(index)}
              >
                <span>{option.label}</span>
                {index === selected && <Check size={16} aria-hidden="true" />}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

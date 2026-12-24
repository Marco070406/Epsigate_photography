"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import {
  WEEKDAYS,
  addDays,
  addMonths,
  formatDate,
  monthWeeks,
  toIso,
  weekdayIndex,
} from "@/lib/calendar";
import { usePopover } from "./usePopover";

interface DateFieldProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
}

/** Date field with a calendar in the site's style; past days cannot be picked. */
export default function DateField({ id, value, onChange }: DateFieldProps) {
  const { open, setOpen, rootRef, panelRef } = usePopover();
  const [today, setToday] = useState("");
  const [cursor, setCursor] = useState("");
  const triggerRef = useRef<HTMLButtonElement>(null);
  const cursorRef = useRef<HTMLButtonElement>(null);
  const focusCursor = useRef(false);

  useEffect(() => {
    if (!open || !focusCursor.current) return;
    focusCursor.current = false;
    cursorRef.current?.focus({ preventScroll: true });
  }, [open, cursor]);

  const openCalendar = () => {
    const now = toIso(new Date());
    setToday(now);
    setCursor(value > now ? value : now);
    focusCursor.current = true;
    setOpen(true);
  };

  const close = () => {
    setOpen(false);
    triggerRef.current?.focus({ preventScroll: true });
  };

  const pick = (iso: string) => {
    onChange(iso);
    close();
  };

  const goTo = (iso: string) => setCursor(iso < today ? today : iso);

  const onPanelKeyDown = (e: KeyboardEvent) => {
    if (e.key !== "Escape") return;
    e.preventDefault();
    e.stopPropagation();
    close();
  };

  const onGridKeyDown = (e: KeyboardEvent) => {
    const targets: Record<string, () => string> = {
      ArrowLeft: () => addDays(cursor, -1),
      ArrowRight: () => addDays(cursor, 1),
      ArrowUp: () => addDays(cursor, -7),
      ArrowDown: () => addDays(cursor, 7),
      Home: () => addDays(cursor, -weekdayIndex(cursor)),
      End: () => addDays(cursor, 6 - weekdayIndex(cursor)),
      PageUp: () => addMonths(cursor, -1),
      PageDown: () => addMonths(cursor, 1),
    };
    const target = targets[e.key];
    if (!target) return;
    e.preventDefault();
    focusCursor.current = true;
    goTo(target());
  };

  return (
    <div
      ref={rootRef}
      className="picker"
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        id={id}
        aria-haspopup="dialog"
        aria-expanded={open}
        className="form-input picker-trigger"
        onClick={() => (open ? setOpen(false) : openCalendar())}
      >
        <span className={value ? undefined : "picker-placeholder"}>
          {value
            ? formatDate(value, { weekday: "short", day: "numeric", month: "long", year: "numeric" })
            : "Choisir une date"}
        </span>
        <CalendarDays className="picker-icon" size={18} aria-hidden="true" />
      </button>

      {open && (
        <div
          ref={panelRef}
          popover="manual"
          role="dialog"
          aria-label="Choisir une date"
          className="picker-panel calendar"
          onKeyDown={onPanelKeyDown}
        >
          <div className="calendar-head">
            <button
              type="button"
              className="calendar-nav"
              aria-label="Mois précédent"
              disabled={cursor.slice(0, 7) <= today.slice(0, 7)}
              onClick={() => goTo(addMonths(cursor, -1))}
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <p className="calendar-month" aria-live="polite">
              {formatDate(cursor, { month: "long", year: "numeric" })}
            </p>
            <button
              type="button"
              className="calendar-nav"
              aria-label="Mois suivant"
              onClick={() => goTo(addMonths(cursor, 1))}
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>

          <table className="calendar-grid" onKeyDown={onGridKeyDown}>
            <thead>
              <tr>
                {WEEKDAYS.map((day) => (
                  <th key={day.long} scope="col" abbr={day.long}>
                    {day.short}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {monthWeeks(cursor).map((week, index) => (
                <tr key={index}>
                  {week.map((iso, weekday) => (
                    <td key={weekday}>
                      {iso && (
                        <button
                          ref={iso === cursor ? cursorRef : undefined}
                          type="button"
                          className="calendar-day"
                          tabIndex={iso === cursor ? 0 : -1}
                          disabled={iso < today}
                          aria-pressed={iso === value}
                          aria-current={iso === today ? "date" : undefined}
                          aria-label={formatDate(iso, { dateStyle: "full" })}
                          onClick={() => pick(iso)}
                        >
                          {Number(iso.slice(8))}
                        </button>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>

          {value && (
            <button type="button" className="calendar-clear" onClick={() => pick("")}>
              Effacer la date
            </button>
          )}
        </div>
      )}
    </div>
  );
}

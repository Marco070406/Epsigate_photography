"use client";

import { createContext, useContext, useState } from "react";
import { errorMessage, SessionExpiredError } from "./adminApi";

export interface AdminTools {
  /** Shows a short message at the bottom of the screen. */
  notify: (text: string, isError?: boolean) => void;
  confirm: (text: string) => Promise<boolean>;
  /** Shows the error, or goes back to the login screen when the session is over. */
  handleError: (error: unknown) => void;
}

export const AdminContext = createContext<AdminTools | null>(null);

export function useAdmin(): AdminTools {
  const tools = useContext(AdminContext);
  if (!tools) throw new Error("useAdmin must be used inside the admin page");
  return tools;
}

interface Submission {
  sending: boolean;
  error: string;
  setError: (error: string) => void;
  submit: (task: () => Promise<void>) => Promise<void>;
}

/** Runs a form's request, keeping its error next to the form. */
export function useSubmit(): Submission {
  const { handleError } = useAdmin();
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const submit = async (task: () => Promise<void>) => {
    setSending(true);
    setError("");
    try {
      await task();
    } catch (err) {
      if (err instanceof SessionExpiredError) handleError(err);
      else setError(errorMessage(err));
    } finally {
      setSending(false);
    }
  };

  return { sending, error, setError, submit };
}

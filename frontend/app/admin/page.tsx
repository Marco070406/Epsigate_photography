"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Briefcase, ExternalLink, Images, LogOut, Mail, Settings, Users } from "lucide-react";
import { useConfirm } from "../components/fields/useConfirm";
import { clearAdminToken, getAdminToken } from "@/lib/api";
import type { MessageItem, PortfolioItem, ServiceItem, SiteSettings, TeamMember } from "@/lib/types";
import { adminFetch, errorMessage, SessionExpiredError } from "./adminApi";
import { AdminContext, type AdminTools } from "./AdminContext";
import Login from "./Login";
import MessagesTab from "./MessagesTab";
import PortfolioTab from "./PortfolioTab";
import ServicesTab from "./ServicesTab";
import SettingsTab from "./SettingsTab";
import TeamTab from "./TeamTab";
import "./admin.css";

const TOAST_MS = 4000;

const TABS = [
  { id: "messages", label: "Messages", Icon: Mail },
  { id: "portfolio", label: "Portfolio", Icon: Images },
  { id: "services", label: "Services", Icon: Briefcase },
  { id: "team", label: "Équipe", Icon: Users },
  { id: "settings", label: "Réglages", Icon: Settings },
] as const;

type TabId = (typeof TABS)[number]["id"];
type Screen = "loading" | "login" | "ready" | "error";

export default function AdminPage() {
  const [screen, setScreen] = useState<Screen>("loading");
  const [notice, setNotice] = useState("");
  const [tab, setTab] = useState<TabId>("messages");
  const [toast, setToast] = useState<{ text: string; isError: boolean } | null>(null);
  const toastTimer = useRef<number>(undefined);
  const { confirm, dialog } = useConfirm();

  const [messages, setMessages] = useState<MessageItem[]>([]);
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);

  const askLogin = useCallback((reason: string) => {
    clearAdminToken();
    setNotice(reason);
    setToast(null);
    setScreen("login");
  }, []);

  const load = useCallback(async () => {
    try {
      // The messages need a valid session: the other lists are public
      const [allMessages, photos, allServices, members, details] = await Promise.all([
        adminFetch<MessageItem[]>("/messages"),
        adminFetch<PortfolioItem[]>("/portfolio?fresh=1"),
        adminFetch<ServiceItem[]>("/services?fresh=1"),
        adminFetch<TeamMember[]>("/team?fresh=1"),
        adminFetch<SiteSettings>("/settings?fresh=1"),
      ]);
      setMessages(allMessages);
      setPortfolio(photos);
      setServices(allServices);
      setTeam(members);
      setSettings(details);
      setScreen("ready");
    } catch (error) {
      if (error instanceof SessionExpiredError) return askLogin(error.message);
      setNotice(errorMessage(error));
      setScreen("error");
    }
  }, [askLogin]);

  useEffect(() => {
    const start = async () => {
      if (getAdminToken()) await load();
      else setScreen("login");
    };
    start();
  }, [load]);

  const tools = useMemo<AdminTools>(() => {
    const notify = (text: string, isError = false) => {
      window.clearTimeout(toastTimer.current);
      setToast({ text, isError });
      toastTimer.current = window.setTimeout(() => setToast(null), TOAST_MS);
    };
    const handleError = (error: unknown) => {
      if (error instanceof SessionExpiredError) askLogin(error.message);
      else notify(errorMessage(error), true);
    };
    return { notify, confirm, handleError };
  }, [confirm, askLogin]);

  const reload = () => {
    setScreen("loading");
    load();
  };

  if (screen === "login") {
    return <div className="admin"><Login notice={notice} onLoggedIn={reload} /></div>;
  }
  if (screen !== "ready") {
    return (
      <div className="admin admin-wait" role="status">
        <p>{screen === "loading" ? "Chargement…" : notice}</p>
        {screen === "error" && (
          <button type="button" className="btn btn-primary" onClick={reload}>Réessayer</button>
        )}
      </div>
    );
  }

  const newMessages = messages.filter(({ status }) => status === "nouveau").length;

  return (
    <AdminContext value={tools}>
      <div className="admin">
        <header className="admin-header">
          <p className="admin-brand">Epsigate</p>
          <nav className="admin-tabs" aria-label="Rubriques">
            {TABS.map(({ id, label, Icon }) => (
              <button key={id} type="button" aria-current={tab === id ? "page" : undefined} onClick={() => setTab(id)}>
                <Icon size={20} aria-hidden="true" />
                {label}
                {id === "messages" && newMessages > 0 && (
                  <span className="admin-badge" aria-label={`${newMessages} à lire`}>{newMessages}</span>
                )}
              </button>
            ))}
          </nav>
          <div className="admin-row-actions">
            <Link href="/" className="admin-icon-btn" title="Voir le site" aria-label="Voir le site">
              <ExternalLink size={20} />
            </Link>
            <button type="button" className="admin-icon-btn" title="Se déconnecter" aria-label="Se déconnecter" onClick={() => askLogin("")}>
              <LogOut size={20} />
            </button>
          </div>
        </header>

        <div className="admin-body">
          {tab === "messages" && <MessagesTab items={messages} setItems={setMessages} />}
          {tab === "portfolio" && <PortfolioTab items={portfolio} setItems={setPortfolio} />}
          {tab === "services" && <ServicesTab items={services} setItems={setServices} photos={portfolio} />}
          {tab === "team" && <TeamTab items={team} setItems={setTeam} />}
          {tab === "settings" && settings && (
            <SettingsTab
              settings={settings}
              onSaved={setSettings}
              onCodeChanged={() => askLogin("Code changé. Entrez le nouveau code.")}
            />
          )}
        </div>

        <div role="status">
          {toast && <p className={`admin-toast${toast.isError ? " is-error" : ""}`}>{toast.text}</p>}
        </div>
        {dialog}
      </div>
    </AdminContext>
  );
}

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, Check, ChevronDown, Command, Copy, Download, FileDown, Globe2, Github, Menu, MessageSquare, Paperclip, Pencil, Plus, RefreshCw, Search, Send, Settings2, Sparkles, Sun, Trash2, Upload, X, Zap } from "lucide-react";
import { t, languages } from "./i18n/translations";
import { streamChat } from "./lib/aiClient";
import { clearChats, readChats, readPreferences, resetPreferences, safeExport, writeChats, writePreferences } from "./lib/storage";
import { downloadText, exportChatJson, exportChatMarkdown } from "./lib/exportChat";
import { DEFAULT_PREFERENCES, type Chat, type ChatMessage, type Language, type Preferences, type SettingsTab, type Theme } from "./types";

const iconProps = { size: 17, strokeWidth: 1.75, className: "shrink-0" };
const makeId = (): string => globalThis.crypto?.randomUUID?.() ?? String(Date.now()) + Math.random().toString(16).slice(2);
const suggestions = [{ key: "idea", prompt: "Помоги придумать идею для нового проекта." }, { key: "explain", prompt: "Объясни сложную тему простыми словами." }, { key: "code", prompt: "Помоги написать чистый и понятный код." }] as const;
const tabs: { id: SettingsTab; icon: typeof Sun }[] = [{ id: "appearance", icon: Sun }, { id: "ai", icon: Zap }, { id: "language", icon: Globe2 }, { id: "data", icon: Download }];

export default function App() {
  const [prefs, setPrefs] = useState<Preferences>(readPreferences);
  const [chats, setChats] = useState<Chat[]>(() => readChats(readPreferences().saveHistory));
  const [activeId, setActiveId] = useState<string | null>(() => readChats(readPreferences().saveHistory)[0]?.id ?? null);
  const [tab, setTab] = useState<SettingsTab>("appearance");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [query, setQuery] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState("");
  const importRef = useRef<HTMLInputElement>(null);
  const attachmentRef = useRef<HTMLInputElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const activeChat = chats.find((chat) => chat.id === activeId) ?? null;
  const tr = (key: Parameters<typeof t>[1]) => t(prefs.language, key);
  const visibleChats = useMemo(() => chats.filter((chat) => chat.title.toLocaleLowerCase().includes(query.toLocaleLowerCase())), [chats, query]);

  useEffect(() => { writePreferences(prefs); document.documentElement.dataset.theme = prefs.theme; document.documentElement.lang = prefs.language; }, [prefs]);
  useEffect(() => { writeChats(chats, prefs.saveHistory); }, [chats, prefs.saveHistory]);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); setDrawerOpen(true); window.setTimeout(() => document.getElementById("chat-search")?.focus(), 80); }
      if (event.key === "Escape") { setDrawerOpen(false); setSettingsOpen(false); }
    };
    window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => { if (toast) { const timer = window.setTimeout(() => setToast(""), 2400); return () => window.clearTimeout(timer); } }, [toast]);

  const patch = <K extends keyof Preferences>(key: K, value: Preferences[K]) => setPrefs((current) => ({ ...current, [key]: value }));
  const newChat = () => {
    const chat: Chat = { id: makeId(), title: tr("newChat"), messages: [], updatedAt: Date.now() };
    setChats((current) => [chat, ...current]); setActiveId(chat.id); setDrawerOpen(false); setSettingsOpen(false);
    window.setTimeout(() => inputRef.current?.focus(), 50);
  };
  const removeChat = (id: string) => {
    const next = chats.filter((chat) => chat.id !== id); setChats(next);
    if (activeId === id) setActiveId(next[0]?.id ?? null);
  };
  const sendMessage = async (value = message) => {
    const text = value.trim(); if (!text || busy) return;
    let chat = activeChat;
    if (!chat) { chat = { id: makeId(), title: text.slice(0, 40), messages: [], updatedAt: Date.now() }; setActiveId(chat.id); }
    const userMessage: ChatMessage = { id: makeId(), role: "user", content: text, createdAt: Date.now() };
    const updated: Chat = { ...chat, title: chat.messages.length ? chat.title : text.slice(0, 40), messages: [...chat.messages, userMessage], updatedAt: Date.now() };
    setChats((current) => [updated, ...current.filter((item) => item.id !== updated.id)]);
    setMessage(""); setBusy(true);
    const controller = new AbortController(); abortRef.current = controller;
    const assistantId = makeId();
    let answer = "";
    try {
      const endpoint = prefs.baseUrl || (import.meta.env.VITE_VORTEX_API_URL as string | undefined) || "";
      if (endpoint) {
        answer = await streamChat({
          endpoint, preferences: prefs, messages: updated.messages, signal: controller.signal,
          onToken: (token) => {
            answer += token;
            setChats((current) => current.map((item) => item.id === updated.id ? { ...item, messages: [...updated.messages, { id: assistantId, role: "assistant", content: answer, createdAt: Date.now() }], updatedAt: Date.now() } : item));
          }
        });
      } else {
        answer = "DEMO MODE — это локальный демонстрационный ответ. Чтобы получать ответы нейросети, укажи Base URL совместимого AI endpoint в настройках.";
      }
      const assistantMessage: ChatMessage = { id: assistantId, role: "assistant", content: answer, createdAt: Date.now() };
      setChats((current) => current.map((item) => item.id === updated.id ? { ...item, messages: [...updated.messages, assistantMessage], updatedAt: Date.now() } : item));
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) setToast("Не удалось получить ответ. Проверь Base URL и настройки endpoint.");
    } finally { abortRef.current = null; setBusy(false); }
  };
  const exportSettings = () => {
    const blob = new Blob([safeExport(prefs)], { type: "application/json" }); const url = URL.createObjectURL(blob);
    const link = document.createElement("a"); link.href = url; link.download = "vortex-settings.json"; link.click(); URL.revokeObjectURL(url); setToast(tr("exported"));
  };
  const importSettings = async (file?: File) => {
    if (!file) return;
    try {
      const parsed: unknown = JSON.parse(await file.text());
      if (!parsed || typeof parsed !== "object" || !("version" in parsed) || parsed.version !== 2 || !("preferences" in parsed) || !parsed.preferences || typeof parsed.preferences !== "object") throw new Error("invalid");
      const imported = parsed.preferences as Partial<Preferences>;
      if (imported.theme !== undefined && !(["midnight", "galaxy-ice", "light"] as const).includes(imported.theme)) throw new Error("invalid");
      if (imported.language !== undefined && !(["ru", "en", "uk", "de", "fr", "es", "pl"] as const).includes(imported.language)) throw new Error("invalid");
      if (imported.temperature !== undefined && (typeof imported.temperature !== "number" || imported.temperature < 0 || imported.temperature > 2)) throw new Error("invalid");
      if (imported.model !== undefined && typeof imported.model !== "string") throw new Error("invalid");
      if (imported.systemPrompt !== undefined && typeof imported.systemPrompt !== "string") throw new Error("invalid");
      const safe = { ...DEFAULT_PREFERENCES, ...imported, apiKey: prefs.apiKey };
      setPrefs(safe); setToast(tr("imported"));
    } catch { setToast(tr("fileError")); }
    if (importRef.current) importRef.current.value = "";
  };
  const updateLanguage = (language: Language) => patch("language", language);
  const closeSettings = () => setSettingsOpen(false);

  const sidebar = <aside className={`sidebar ${collapsed ? "sidebar-collapsed" : ""}`}>
    <div className="sidebar-head">
      <a className="brand" href="#home" aria-label="VORTEX AI"><span className="brand-symbol">V</span>{!collapsed && <span>VORTEX <b>AI</b></span>}</a>
      <button className="icon-button collapse-button" onClick={() => setCollapsed((v) => !v)} aria-label="Collapse sidebar"><ChevronDown {...iconProps} /></button>
    </div>
    <button className="new-chat-button" onClick={newChat}><Plus {...iconProps}/>{!collapsed && <span>{tr("newChat")}</span>}</button>
    {!collapsed && <label className="search-box"><Search {...iconProps}/><input id="chat-search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={tr("search")}/><kbd><Command size={11}/> K</kbd></label>}
    {!collapsed && <div className="side-label">{tr("recent")}</div>}
    <div className="history-list">
      {visibleChats.map((chat) => <div key={chat.id} className={`history-item ${chat.id === activeId ? "selected" : ""}`}>
        <button className="history-open" onClick={() => { setActiveId(chat.id); setDrawerOpen(false); }} title={chat.title}><MessageSquare {...iconProps}/>{!collapsed && <span>{chat.title}</span>}</button>
        {!collapsed && <button className="history-delete" onClick={() => removeChat(chat.id)} aria-label="Delete conversation"><Trash2 size={15} strokeWidth={1.75}/></button>}
      </div>)}
      {!collapsed && visibleChats.length === 0 && <p className="empty-history">{tr("noChats")}</p>}
    </div>
    <div className="sidebar-bottom">
      <a className="telegram-link" href="https://t.me/vortextai_bot" target="_blank" rel="noopener noreferrer"><Bot {...iconProps}/>{!collapsed && <span>@vortextai_bot</span>}<span className="external-mark">↗</span></a>
      <button className="profile-button" onClick={() => setSettingsOpen(true)}><span className="profile-avatar">V</span>{!collapsed && <span className="profile-copy"><b>VORTEX AI</b><small>{tr("profile")}</small></span>}<Settings2 size={17} strokeWidth={1.75} className="shrink-0 profile-settings"/></button>
    </div>
  </aside>;

  return <div className="app-shell" id="home">
    
    {sidebar}
    <AnimatePresence>{drawerOpen && <><motion.button className="drawer-scrim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDrawerOpen(false)} aria-label={tr("close")}/><motion.div className="mobile-drawer" initial={{ x: -300 }} animate={{ x: 0 }} exit={{ x: -300 }} transition={{ duration: .2 }}>{sidebar}<button className="drawer-close icon-button" onClick={() => setDrawerOpen(false)}><X {...iconProps}/></button></motion.div></>}</AnimatePresence>
    <main className="main-area">
      <header className="workspace-header"><div className="mobile-head"><button className="icon-button" onClick={() => setDrawerOpen(true)} aria-label={tr("menu")}><Menu {...iconProps}/></button><a className="brand" href="#home"><span className="brand-symbol">V</span><span>VORTEX <b>AI</b></span></a></div><div className="workspace-heading"><span className="status-dot"/><span>VORTEX AI</span><span className="slash">/</span><span className="muted">{activeChat?.title ?? "Workspace"}</span></div><div className="header-actions">
        <select className="language-quick" value={prefs.language} onChange={(e) => updateLanguage(e.target.value as Language)} aria-label={tr("language")}>{languages.map((lang) => <option key={lang.code} value={lang.code}>{lang.label}</option>)}</select>
        <a className="header-telegram" href="https://t.me/vortextai_bot" target="_blank" rel="noreferrer"><Bot size={16} strokeWidth={1.75}/><span>{tr("launch")}</span></a>
      </div></header>
      <section className="chat-stage">
        {activeChat && activeChat.messages.length > 0 ? <div className="message-stream">{activeChat.messages.map((item) => <article className={`message-row ${item.role}`} key={item.id}><div className="message-avatar">{item.role === "user" ? "Y" : "V"}</div><div className="message-content"><span className="message-author">{item.role === "user" ? tr("you") : tr("assistant")}</span><p>{item.content}</p><div className="message-tools"><button onClick={() => { void navigator.clipboard?.writeText(item.content); setToast("Copied"); }} aria-label="Copy message"><Copy size={14}/></button>{item.role === "user" ? <button onClick={() => { setMessage(item.content); inputRef.current?.focus(); }} aria-label="Edit and resend"><Pencil size={14}/> Edit &amp; Resend</button> : <button onClick={() => { const lastUser = [...(activeChat?.messages ?? [])].reverse().find((message) => message.role === "user"); if (lastUser) void sendMessage(lastUser.content); }} aria-label="Retry"><RefreshCw size={14}/> Retry</button>}</div></div></article>)}{busy && <div className="typing-indicator"><i/><i/><i/></div>}</div> :
        <div className="welcome-panel"><motion.div className="welcome-mark" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .35 }}><Sparkles size={24} strokeWidth={1.75}/></motion.div><p className="eyebrow">YOUR PERSONAL AI SPACE</p><h1>{tr("welcome")}</h1><p className="welcome-sub">{tr("welcomeSub")}</p><div className="suggestion-grid">{suggestions.map((item) => <button key={item.key} className="suggestion-card" onClick={() => sendMessage(item.prompt)}><Sparkles size={17} strokeWidth={1.75}/><span>{tr(item.key)}</span></button>)}</div></div>}
      </section>
      <div className="composer-wrap"><div className="composer"><input ref={attachmentRef} type="file" accept=".txt,.md,.json,.csv,text/plain,application/json,text/csv" hidden onChange={(event) => { const file = event.target.files?.[0]; if (!file) return; if (file.size > 2 * 1024 * 1024) { setToast("File is too large (max 2 MB)"); event.target.value = ""; return; } void file.text().then((content) => setMessage((current) => current ? current + "\\n\\n" + content : content)); event.target.value = ""; }}/><button className="icon-button" onClick={() => attachmentRef.current?.click()} aria-label="Attach file"><Paperclip size={17}/></button><textarea ref={inputRef} value={message} onChange={(e) => setMessage(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); void sendMessage(); } }} placeholder={tr("placeholder")} rows={1}/><button className="send-button" onClick={() => busy ? abortRef.current?.abort() : void sendMessage()} disabled={!busy && !message.trim()} aria-label={busy ? "Stop" : tr("send")}>{busy ? <X size={17} strokeWidth={1.75}/> : <Send size={17} strokeWidth={1.75}/>}</button></div><div className="composer-foot"><span>{tr("online")}</span><span>ENTER ↵</span></div></div>
      <footer className="workspace-footer"><span>VORTEX AI · 2026</span><a href="https://github.com/kqxwx/vortexai" target="_blank" rel="noreferrer"><Github size={14} strokeWidth={1.75}/> GitHub</a></footer>
    </main>
    <AnimatePresence>{settingsOpen && <><motion.button className="settings-scrim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={closeSettings} aria-label={tr("close")}/><motion.aside className="settings-panel" initial={{ x: 420, opacity: .8 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 420, opacity: .8 }} transition={{ duration: .22 }}><div className="settings-heading"><div><span className="eyebrow">VORTEX / PREFERENCES</span><h2>{tr("settings")}</h2></div><button className="icon-button" onClick={closeSettings} aria-label={tr("close")}><X {...iconProps}/></button></div>
      <div className="settings-tabs" role="tablist">{tabs.map(({ id, icon: Icon }) => <button key={id} role="tab" aria-selected={tab === id} className={tab === id ? "active" : ""} onClick={() => setTab(id)}><Icon size={15} strokeWidth={1.75}/><span>{tr(id)}</span></button>)}</div>
      <div className="settings-content">
        {tab === "appearance" && <section><h3>{tr("appearance")}</h3><p className="settings-description">{tr("themeDescription")}</p><div className="theme-grid">{(["midnight", "galaxy-ice", "light"] as Theme[]).map((theme) => <button key={theme} className={`theme-option theme-${theme} ${prefs.theme === theme ? "chosen" : ""}`} onClick={() => patch("theme", theme)}><span className="theme-preview"/><b>{theme === "midnight" ? tr("midnight") : theme === "galaxy-ice" ? tr("galaxyIce") : tr("light")}</b>{prefs.theme === theme && <Check size={15}/>}</button>)}</div></section>}
        {tab === "ai" && <section className="form-stack"><label>Base URL<input type="url" value={prefs.baseUrl} onChange={(e) => patch("baseUrl", e.target.value)} placeholder="https://your-api.example/v1/chat/completions"/></label><label>{tr("model")}<select value={prefs.model} onChange={(e) => patch("model", e.target.value)}><option value="gemini-2.5-flash">Gemini 2.5 Flash</option><option value="gemini-2.5-pro">Gemini 2.5 Pro</option><option value="gpt-4.1-mini">GPT-4.1 mini</option><option value="claude-sonnet">Claude Sonnet</option></select></label><label className="range-label">{tr("temperature")} <output>{prefs.temperature.toFixed(1)}</output><input type="range" min="0" max="2" step="0.1" value={prefs.temperature} onChange={(e) => patch("temperature", Number(e.target.value))}/></label><label>{tr("systemPrompt")}<textarea rows={4} value={prefs.systemPrompt} onChange={(e) => patch("systemPrompt", e.target.value)}/></label><label>{tr("apiKey")}<input type="password" autoComplete="off" value={prefs.apiKey} onChange={(e) => patch("apiKey", e.target.value)} placeholder="••••••••••••"/></label><p className="warning-note"><Zap size={15} strokeWidth={1.75}/>{tr("keyWarning")}</p></section>}
        {tab === "language" && <section><h3>{tr("language")}</h3><div className="language-list">{languages.map((lang) => <button key={lang.code} className={prefs.language === lang.code ? "chosen" : ""} onClick={() => updateLanguage(lang.code)}><Globe2 size={16} strokeWidth={1.75}/><span>{lang.label}</span>{prefs.language === lang.code && <Check size={16}/>}</button>)}</div></section>}
        {tab === "data" && <section className="form-stack"><div className="setting-toggle"><div><b>{tr("saveHistory")}</b><small>localStorage</small></div><button role="switch" aria-checked={prefs.saveHistory} className={`switch ${prefs.saveHistory ? "on" : ""}`} onClick={() => patch("saveHistory", !prefs.saveHistory)}><span/></button></div><button className="action-row" onClick={exportSettings}><Download {...iconProps}/>{tr("export")}</button>{activeChat && <><button className="action-row" onClick={() => { downloadText("vortex-chat.md", exportChatMarkdown(activeChat), "text/markdown;charset=utf-8"); setToast("Chat exported"); }}><FileDown {...iconProps}/>Export chat (.md)</button><button className="action-row" onClick={() => { downloadText("vortex-chat.json", exportChatJson(activeChat), "application/json"); setToast("Chat exported"); }}><FileDown {...iconProps}/>Export chat (.json)</button></>}<button className="action-row" onClick={() => importRef.current?.click()}><Upload {...iconProps}/>{tr("import")}</button><input ref={importRef} type="file" accept="application/json,.json" hidden onChange={(e) => void importSettings(e.target.files?.[0])}/><button className="action-row danger" onClick={() => { if (window.confirm(tr("confirmClear"))) { clearChats(); setChats([]); setActiveId(null); setToast(tr("deleted")); } }}>{tr("clearHistory")}</button><button className="action-row danger" onClick={() => { if (window.confirm(tr("confirmReset"))) { resetPreferences(); setPrefs(DEFAULT_PREFERENCES); setToast(tr("settingsSaved")); } }}>{tr("reset")}</button><p className="settings-description">JSON export omits API keys and other secrets.</p></section>}
      </div>
      <div className="settings-bottom"><span className="status-dot"/>{tr("settingsSaved")}</div>
    </motion.aside></>}</AnimatePresence>
    <AnimatePresence>{toast && <motion.div className="toast-message" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}>{toast}</motion.div>}</AnimatePresence>
  </div>;
}

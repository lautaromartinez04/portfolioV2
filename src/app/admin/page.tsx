"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  Mail,
  MessageCircle,
  Phone,
  RefreshCw,
  Save,
  Search,
  Trash2,
  User,
} from "lucide-react";
import type { ContactStatus, ContactSubmission } from "@/lib/contacts-store";

const STATUS_META: Record<
  ContactStatus,
  { label: string; badgeClass: string; activePill: string }
> = {
  nuevo: {
    label: "Nueva",
    badgeClass: "border-sky-400/45 bg-sky-500/15 text-sky-200",
    activePill: "border-sky-300 bg-sky-400/20 text-white",
  },
  leido: {
    label: "Leída",
    badgeClass: "border-amber-400/40 bg-amber-500/15 text-amber-200",
    activePill: "border-amber-300 bg-amber-400/20 text-white",
  },
  respondido: {
    label: "Respondida",
    badgeClass: "border-emerald-400/45 bg-emerald-500/15 text-emerald-200",
    activePill: "border-emerald-300 bg-emerald-400/20 text-white",
  },
  archivado: {
    label: "Archivada",
    badgeClass: "border-slate-400/35 bg-slate-500/15 text-slate-300",
    activePill: "border-slate-300 bg-slate-400/20 text-white",
  },
};

const ALL_STATUSES: ContactStatus[] = [
  "nuevo",
  "leido",
  "respondido",
  "archivado",
];

function formatDate(iso: string) {
  try {
    return new Intl.DateTimeFormat("es-AR", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function toWhatsappHref(phone: string, nombre: string) {
  const digits = phone.replace(/[^\d]/g, "");
  if (digits.length < 8) return null;
  const text = encodeURIComponent(
    `Hola ${nombre}, ¿cómo estás? Te escribo por tu consulta en mi portfolio.`
  );
  return `https://wa.me/${digits}?text=${text}`;
}

export default function AdminPage() {
  const [checking, setChecking] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [adminUser, setAdminUser] = useState("");
  const [smtpConfigured, setSmtpConfigured] = useState(false);
  const [usingDefaultCreds, setUsingDefaultCreds] = useState(false);

  // Login form
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  // Contacts state
  const [contacts, setContacts] = useState<ContactSubmission[]>([]);
  const [loadingContacts, setLoadingContacts] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<"todas" | ContactStatus>(
    "todas"
  );
  const [search, setSearch] = useState("");
  const [notesDraft, setNotesDraft] = useState("");
  const [savingNotes, setSavingNotes] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const loadContacts = useCallback(async () => {
    setLoadingContacts(true);
    try {
      const res = await fetch("/api/admin/contacts", { cache: "no-store" });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      const data = (await res.json()) as {
        ok?: boolean;
        contacts?: ContactSubmission[];
        smtpConfigured?: boolean;
        usingDefaultCredentials?: boolean;
      };
      if (data.ok && Array.isArray(data.contacts)) {
        setContacts(data.contacts);
        setSmtpConfigured(Boolean(data.smtpConfigured));
        setUsingDefaultCreds(Boolean(data.usingDefaultCredentials));
        setSelectedId((prev) => {
          if (prev && data.contacts?.some((c) => c.id === prev)) return prev;
          return data.contacts?.[0]?.id ?? null;
        });
      }
    } finally {
      setLoadingContacts(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch("/api/admin/session", { cache: "no-store" });
        const data = (await res.json()) as {
          authenticated?: boolean;
          username?: string;
          smtpConfigured?: boolean;
          usingDefaultCredentials?: boolean;
        };
        if (!active) return;
        if (data.authenticated) {
          setAuthenticated(true);
          setAdminUser(data.username || "");
          setSmtpConfigured(Boolean(data.smtpConfigured));
          setUsingDefaultCreds(Boolean(data.usingDefaultCredentials));
          await loadContacts();
        }
      } finally {
        if (active) setChecking(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [loadContacts]);

  const selectedContact = useMemo(
    () => contacts.find((c) => c.id === selectedId) ?? null,
    [contacts, selectedId]
  );

  useEffect(() => {
    setNotesDraft(selectedContact?.notes ?? "");
    setSavedNotice(false);
  }, [selectedContact?.id, selectedContact?.notes]);

  const filteredContacts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return contacts.filter((c) => {
      if (filterStatus !== "todas" && c.status !== filterStatus) return false;
      if (!q) return true;
      const haystack = `${c.nombre} ${c.apellido} ${c.email} ${c.telefono} ${c.detalle} ${c.notes}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [contacts, filterStatus, search]);

  const stats = useMemo(() => {
    return {
      total: contacts.length,
      nuevas: contacts.filter((c) => c.status === "nuevo").length,
      respondidas: contacts.filter((c) => c.status === "respondido").length,
    };
  }, [contacts]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setLoginLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        username?: string;
      };
      if (!res.ok || !data.ok) {
        setLoginError(data.error || "Credenciales inválidas.");
        return;
      }
      setAuthenticated(true);
      setAdminUser(data.username || username);
      setPassword("");
      await loadContacts();
    } catch {
      setLoginError("Error de conexión con el servidor.");
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthenticated(false);
    setContacts([]);
    setSelectedId(null);
  };

  const handleStatusChange = async (id: string, status: ContactStatus) => {
    setUpdatingId(id);
    try {
      const res = await fetch(`/api/admin/contacts/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        contact?: ContactSubmission;
      };
      if (data.ok && data.contact) {
        setContacts((prev) =>
          prev.map((c) => (c.id === id ? data.contact! : c))
        );
      }
    } finally {
      setUpdatingId(null);
    }
  };

  const handleSelectContact = (contact: ContactSubmission) => {
    setSelectedId(contact.id);
    if (contact.status === "nuevo") {
      void handleStatusChange(contact.id, "leido");
    }
  };

  const handleSaveNotes = async () => {
    if (!selectedContact) return;
    setSavingNotes(true);
    setSavedNotice(false);
    try {
      const res = await fetch(`/api/admin/contacts/${selectedContact.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notes: notesDraft }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        contact?: ContactSubmission;
      };
      if (data.ok && data.contact) {
        setContacts((prev) =>
          prev.map((c) => (c.id === selectedContact.id ? data.contact! : c))
        );
        setSavedNotice(true);
        setTimeout(() => setSavedNotice(false), 2000);
      }
    } finally {
      setSavingNotes(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("¿Seguro que querés eliminar esta solicitud?")) return;
    setUpdatingId(id);
    try {
      const res = await fetch(`/api/admin/contacts/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setContacts((prev) => {
          const next = prev.filter((c) => c.id !== id);
          if (selectedId === id) {
            setSelectedId(next[0]?.id ?? null);
          }
          return next;
        });
      }
    } finally {
      setUpdatingId(null);
    }
  };

  if (checking) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#030612] text-[#dce6f7]">
        <div className="flex items-center gap-3 font-mono text-sm">
          <Loader2 className="h-5 w-5 animate-spin text-[#98c2ff]" />
          <span>Verificando sesión...</span>
        </div>
      </main>
    );
  }

  if (!authenticated) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#030612]/90 px-5 py-12 backdrop-blur-sm">
        <div className="w-full max-w-md rounded-3xl border border-[#7eb2ff]/28 bg-[#071024]/90 p-8 shadow-[0_20px_60px_rgba(0,0,0,0.65)] backdrop-blur-xl">
          <div className="flex items-center justify-between">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#7eb2ff]/40 bg-[#0d1f44] text-[#dcecff]">
              <Lock className="h-5 w-5" />
            </div>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 font-mono text-xs text-[#a9bee0] transition-colors hover:border-[#98c2ff]/60 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Portfolio
            </Link>
          </div>

          <h1 className="mt-6 font-display text-2xl font-bold text-white">
            Panel de Solicitudes
          </h1>
          <p className="mt-1.5 text-sm text-[#9cb2d6]">
            Ingresá con tu usuario y clave para ver y responder los mensajes de
            contacto.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-user"
                className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#98c2ff]"
              >
                Usuario
              </label>
              <input
                id="admin-user"
                type="text"
                required
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="lautaro"
                className="w-full rounded-2xl border border-[#7eb2ff]/25 bg-[#040917] px-4 py-3 text-sm text-white placeholder-[#6f83a6] outline-none focus:border-[#98c2ff] focus:ring-2 focus:ring-[#7eb2ff]/25"
              />
            </div>

            <div>
              <label
                htmlFor="admin-pass"
                className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#98c2ff]"
              >
                Contraseña
              </label>
              <input
                id="admin-pass"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full rounded-2xl border border-[#7eb2ff]/25 bg-[#040917] px-4 py-3 text-sm text-white placeholder-[#6f83a6] outline-none focus:border-[#98c2ff] focus:ring-2 focus:ring-[#7eb2ff]/25"
              />
            </div>

            {loginError && (
              <p className="rounded-2xl border border-rose-400/35 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-200">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              disabled={loginLoading}
              className="mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#dcecff] via-[#bfd8ff] to-[#98c2ff] px-6 py-3 font-display text-sm font-semibold text-[#050b1c] shadow-[0_8px_28px_rgba(126,178,255,0.35)] transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_34px_rgba(126,178,255,0.5)] disabled:opacity-65"
            >
              {loginLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Ingresando...
                </>
              ) : (
                "Ingresar al panel"
              )}
            </button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#030612]/94 pb-16 text-[#eef5ff] backdrop-blur-sm">
      {/* Barra superior del panel */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#040918]/90 backdrop-blur-xl">
        <div className="mx-auto flex w-[min(94%,82rem)] flex-wrap items-center justify-between gap-4 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#7eb2ff]/40 bg-[#0b1b3c] text-[#dcecff]">
              <Inbox className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-display text-lg font-bold text-white sm:text-xl">
                Panel de Contacto
              </h1>
              <p className="font-mono text-[11px] text-[#8ca3c7]">
                Sesión: {adminUser} · portfolio.castaneus.com
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => void loadContacts()}
              disabled={loadingContacts}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#7eb2ff]/35 bg-[#091633] px-4 py-2 font-mono text-xs text-[#dcecff] transition-all hover:border-[#dcecff] hover:text-white disabled:opacity-60"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loadingContacts ? "animate-spin" : ""}`}
              />
              Actualizar
            </button>

            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 font-mono text-xs text-[#cbd8ee] transition-colors hover:border-[#98c2ff]/60 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Ver portfolio
            </Link>

            <button
              type="button"
              onClick={() => void handleLogout()}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-rose-400/35 bg-rose-500/10 px-4 py-2 font-mono text-xs text-rose-200 transition-colors hover:border-rose-300 hover:bg-rose-500/20"
            >
              <LogOut className="h-3.5 w-3.5" />
              Salir
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto mt-8 w-[min(94%,82rem)] space-y-6">
        {/* Alertas de configuración para producción */}
        {(!smtpConfigured || usingDefaultCreds) && (
          <div className="flex flex-wrap items-start gap-3 rounded-2xl border border-amber-400/35 bg-amber-500/10 px-5 py-3.5 text-xs text-amber-100 sm:text-sm">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
            <div className="space-y-1">
              {!smtpConfigured && (
                <p>
                  <strong>SMTP pendiente:</strong> las solicitudes se guardan acá
                  en <code>/admin</code>, pero para que salgan los 2 mails
                  automáticos configurá <code>SMTP_HOST</code>,{" "}
                  <code>SMTP_USER</code> y <code>SMTP_PASS</code> en el{" "}
                  <code>.env</code> de Coolify.
                </p>
              )}
              {usingDefaultCreds && (
                <p>
                  <strong>Credenciales por defecto activas:</strong> definí{" "}
                  <code>ADMIN_USER</code>, <code>ADMIN_PASS</code> y{" "}
                  <code>ADMIN_SESSION_SECRET</code> en producción.
                </p>
              )}
            </div>
          </div>
        )}

        {/* Métricas rápidas */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#7eb2ff]/20 bg-[#071024]/85 p-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8ca3c7]">
              Total recibidas
            </p>
            <p className="mt-2 font-display text-3xl font-bold text-white">
              {stats.total}
            </p>
          </div>
          <div className="rounded-2xl border border-sky-400/25 bg-[#07152c]/85 p-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-sky-300">
              Nuevas sin leer
            </p>
            <p className="mt-2 font-display text-3xl font-bold text-sky-200">
              {stats.nuevas}
            </p>
          </div>
          <div className="rounded-2xl border border-emerald-400/25 bg-[#061a20]/85 p-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-emerald-300">
              Respondidas
            </p>
            <p className="mt-2 font-display text-3xl font-bold text-emerald-200">
              {stats.respondidas}
            </p>
          </div>
          <div className="rounded-2xl border border-white/12 bg-[#071024]/85 p-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8ca3c7]">
              Envío de mails (SMTP)
            </p>
            <p
              className={`mt-2.5 inline-flex items-center gap-1.5 font-display text-lg font-semibold ${
                smtpConfigured ? "text-emerald-300" : "text-amber-300"
              }`}
            >
              <span
                className={`h-2.5 w-2.5 rounded-full ${
                  smtpConfigured ? "bg-emerald-400" : "bg-amber-400"
                }`}
              />
              {smtpConfigured ? "Activo" : "Sin configurar"}
            </p>
          </div>
        </div>

        {/* Buscador y filtros por estado */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div className="relative w-full md:max-w-sm">
            <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#7f96bd]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar por nombre, mail, teléfono o texto..."
              className="w-full rounded-full border border-[#7eb2ff]/25 bg-[#060f22] py-2.5 pr-4 pl-10 text-sm text-white placeholder-[#7086ab] outline-none focus:border-[#98c2ff]"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setFilterStatus("todas")}
              className={`cursor-pointer rounded-full border px-4 py-1.5 font-mono text-xs transition-all ${
                filterStatus === "todas"
                  ? "border-[#dcecff] bg-[#dcecff] font-semibold text-[#050b1c]"
                  : "border-white/15 bg-[#071024] text-[#b8c8e6] hover:border-[#7eb2ff]/60 hover:text-white"
              }`}
            >
              Todas ({contacts.length})
            </button>
            {ALL_STATUSES.map((st) => {
              const count = contacts.filter((c) => c.status === st).length;
              return (
                <button
                  key={st}
                  type="button"
                  onClick={() => setFilterStatus(st)}
                  className={`cursor-pointer rounded-full border px-4 py-1.5 font-mono text-xs transition-all ${
                    filterStatus === st
                      ? STATUS_META[st].activePill
                      : "border-white/15 bg-[#071024] text-[#b8c8e6] hover:border-[#7eb2ff]/60 hover:text-white"
                  }`}
                >
                  {STATUS_META[st].label} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Bandeja maestro-detalle */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Lista de solicitudes */}
          <div className="space-y-2.5 lg:col-span-5">
            {filteredContacts.length === 0 ? (
              <div className="rounded-3xl border border-white/10 bg-[#060f22]/80 p-10 text-center">
                <Inbox className="mx-auto h-9 w-9 text-[#5b7399]" />
                <p className="mt-3 font-display text-base font-semibold text-white">
                  No hay solicitudes para mostrar
                </p>
                <p className="mt-1 text-xs text-[#8ca3c7]">
                  Cuando alguien complete el formulario de contacto va a
                  aparecer acá al instante.
                </p>
              </div>
            ) : (
              filteredContacts.map((item) => {
                const isSelected = item.id === selectedId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectContact(item)}
                    className={`w-full cursor-pointer rounded-2xl border p-4 text-left transition-all ${
                      isSelected
                        ? "border-[#98c2ff]/80 bg-[#0c1d3e]/95 shadow-[0_0_24px_rgba(126,178,255,0.2)]"
                        : "border-white/10 bg-[#060f22]/85 hover:border-[#7eb2ff]/40 hover:bg-[#091630]"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-display text-base font-semibold text-white">
                        {item.nombre} {item.apellido}
                      </p>
                      <span
                        className={`shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${STATUS_META[item.status].badgeClass}`}
                      >
                        {STATUS_META[item.status].label}
                      </span>
                    </div>
                    <p className="mt-1 truncate font-mono text-xs text-[#98c2ff]">
                      {item.email} · {item.telefono}
                    </p>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#cbd8ee]/85">
                      {item.detalle}
                    </p>
                    <p className="mt-2.5 flex items-center gap-1.5 font-mono text-[10.5px] text-[#7c93b8]">
                      <Clock className="h-3 w-3" />
                      {formatDate(item.createdAt)}
                    </p>
                  </button>
                );
              })
            )}
          </div>

          {/* Detalle completo de la solicitud seleccionada */}
          <div className="lg:col-span-7">
            {selectedContact ? (
              <div className="rounded-3xl border border-[#7eb2ff]/25 bg-[#060f22]/90 p-6 shadow-[0_16px_45px_rgba(0,0,0,0.45)] sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#7eb2ff]/35 bg-[#0c1d3e] text-[#dcecff]">
                        <User className="h-4 w-4" />
                      </span>
                      <div>
                        <h2 className="font-display text-2xl font-bold text-white">
                          {selectedContact.nombre} {selectedContact.apellido}
                        </h2>
                        <p className="font-mono text-xs text-[#8ca3c7]">
                          Recibida el {formatDate(selectedContact.createdAt)}
                        </p>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={updatingId === selectedContact.id}
                    onClick={() => void handleDelete(selectedContact.id)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-rose-400/35 bg-rose-500/10 px-3.5 py-1.5 font-mono text-xs text-rose-200 transition-colors hover:border-rose-300 hover:bg-rose-500/20 disabled:opacity-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Eliminar
                  </button>
                </div>

                {/* Datos de contacto rápido */}
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={`mailto:${selectedContact.email}?subject=${encodeURIComponent(
                      `Re: Tu consulta en mi portfolio · Lautaro Martínez`
                    )}`}
                    className="inline-flex items-center gap-2 rounded-full border border-[#7eb2ff]/40 bg-[#0a1b3b] px-4 py-2 font-mono text-xs text-[#eef5ff] transition-all hover:border-[#dcecff] hover:text-white"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#98c2ff]" />
                    {selectedContact.email}
                  </a>

                  <a
                    href={`tel:${selectedContact.telefono}`}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 font-mono text-xs text-[#eef5ff] transition-all hover:border-[#98c2ff]/60"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#98c2ff]" />
                    {selectedContact.telefono}
                  </a>

                  {(() => {
                    const waUrl = toWhatsappHref(
                      selectedContact.telefono,
                      selectedContact.nombre
                    );
                    if (!waUrl) return null;
                    return (
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-emerald-400/45 bg-emerald-500/15 px-4 py-2 font-mono text-xs text-emerald-200 transition-all hover:border-emerald-300 hover:bg-emerald-500/25 hover:text-white"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        Responder por WhatsApp
                      </a>
                    );
                  })()}
                </div>

                {/* Mensaje / Detalle */}
                <div className="mt-6 rounded-2xl border border-white/10 bg-[#040917] p-5">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#98c2ff]">
                    Detalle enviado
                  </p>
                  <p className="mt-2.5 whitespace-pre-wrap text-sm leading-relaxed text-[#eef4ff] sm:text-[15px]">
                    {selectedContact.detalle}
                  </p>
                </div>

                {/* Estado de la solicitud */}
                <div className="mt-6">
                  <p className="mb-2.5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#8ca3c7]">
                    Estado de seguimiento
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {ALL_STATUSES.map((st) => {
                      const active = selectedContact.status === st;
                      return (
                        <button
                          key={st}
                          type="button"
                          disabled={updatingId === selectedContact.id}
                          onClick={() =>
                            void handleStatusChange(selectedContact.id, st)
                          }
                          className={`cursor-pointer rounded-full border px-4 py-1.5 font-mono text-xs transition-all ${
                            active
                              ? STATUS_META[st].activePill
                              : "border-white/15 bg-[#040917] text-[#a9bee0] hover:border-[#7eb2ff]/55 hover:text-white"
                          }`}
                        >
                          {STATUS_META[st].label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Estado de envío de los 2 mails */}
                <div className="mt-6 flex flex-wrap gap-2.5 font-mono text-[11px]">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 ${
                      selectedContact.emailLog.autoReplySent
                        ? "border-emerald-400/35 bg-emerald-500/10 text-emerald-200"
                        : "border-white/15 bg-white/[0.03] text-[#8ca3c7]"
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Mail al remitente:{" "}
                    {selectedContact.emailLog.autoReplySent
                      ? "Enviado"
                      : "Pendiente SMTP"}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 ${
                      selectedContact.emailLog.ownerNotified
                        ? "border-emerald-400/35 bg-emerald-500/10 text-emerald-200"
                        : "border-white/15 bg-white/[0.03] text-[#8ca3c7]"
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Aviso a tu mail:{" "}
                    {selectedContact.emailLog.ownerNotified
                      ? "Enviado"
                      : "Pendiente SMTP"}
                  </span>
                </div>

                {/* Notas internas */}
                <div className="mt-6 border-t border-white/10 pt-5">
                  <label
                    htmlFor="admin-notes"
                    className="mb-2 block font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#98c2ff]"
                  >
                    Notas internas (solo visibles para vos)
                  </label>
                  <textarea
                    id="admin-notes"
                    rows={3}
                    value={notesDraft}
                    onChange={(e) => setNotesDraft(e.target.value)}
                    placeholder="Ej: Presupuesto enviado el martes, coordinar call el jueves..."
                    className="w-full resize-y rounded-2xl border border-[#7eb2ff]/25 bg-[#040917] px-4 py-3 text-sm text-white placeholder-[#697fa3] outline-none focus:border-[#98c2ff]"
                  />
                  <div className="mt-3 flex items-center justify-between gap-3">
                    <span className="font-mono text-xs text-emerald-300">
                      {savedNotice ? "Notas guardadas." : ""}
                    </span>
                    <button
                      type="button"
                      disabled={savingNotes}
                      onClick={() => void handleSaveNotes()}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#dcecff]/80 bg-[#dcecff] px-5 py-2 font-display text-xs font-semibold text-[#050b1c] transition-all hover:-translate-y-0.5 disabled:opacity-60"
                    >
                      {savingNotes ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Save className="h-3.5 w-3.5" />
                      )}
                      Guardar notas
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex h-full min-h-[280px] items-center justify-center rounded-3xl border border-white/10 bg-[#060f22]/60 p-8 text-center text-sm text-[#8ca3c7]">
                Seleccioná una solicitud de la izquierda para ver todos sus
                datos.
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import PageShell from "@/components/PageShell";
import {
  Settings,
  User,
  Palette,
  Bell,
  Shield,
  Globe,
  ChevronRight,
  Save,
  Camera,
  CheckCircle2,
  Zap,
  Moon,
  Sun,
  Monitor,
  Mail,
  Smartphone,
  Lock,
  LogOut,
  Trash2,
} from "lucide-react";

type ThemeOption = "light" | "dark" | "system";
type Section = "profile" | "appearance" | "notifications" | "security";

const SECTIONS = [
  { key: "profile" as Section, label: "Profile", icon: User, description: "Manage your account details" },
  { key: "appearance" as Section, label: "Appearance", icon: Palette, description: "Theme and display preferences" },
  { key: "notifications" as Section, label: "Notifications", icon: Bell, description: "Control what you're notified about" },
  { key: "security" as Section, label: "Security", icon: Shield, description: "Password and account security" },
];

const THEME_OPTIONS: { value: ThemeOption; label: string; icon: React.ElementType }[] = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
];

const NOTIFICATION_PREFS = [
  { id: "notif-email", label: "Email notifications", desc: "Receive updates via email", icon: Mail, defaultOn: true },
  { id: "notif-push", label: "Push notifications", desc: "Browser push alerts", icon: Smartphone, defaultOn: true },
  { id: "notif-tasks", label: "Task reminders", desc: "Reminders for pending tasks", icon: CheckCircle2, defaultOn: true },
  { id: "notif-team", label: "Team activity", desc: "Updates from your team", icon: User, defaultOn: false },
  { id: "notif-system", label: "System updates", desc: "Product news and updates", icon: Zap, defaultOn: false },
];

function Toggle({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      role="switch"
      aria-checked={on}
      className="relative w-10 h-5 rounded-full transition-all duration-200 shrink-0"
      style={{ background: on ? "var(--brand-primary)" : "var(--bg-elevated)" }}
    >
      <span
        className="absolute top-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-all duration-200"
        style={{ left: on ? "calc(100% - 18px)" : "2px" }}
      />
    </button>
  );
}

export default function SettingsPage() {
  const { data: session } = useSession();
  const [activeSection, setActiveSection] = useState<Section>("profile");
  const [theme, setTheme] = useState<ThemeOption>("dark");
  const [notifToggles, setNotifToggles] = useState<Record<string, boolean>>(
    Object.fromEntries(NOTIFICATION_PREFS.map((p) => [p.id, p.defaultOn]))
  );
  const [saved, setSaved] = useState(false);
  
  const [profile, setProfile] = useState({ 
    name: "User", 
    email: "user@example.com", 
    role: "User", 
    bio: "Building great products one task at a time." 
  });

  // Update profile when session is available
  useEffect(() => {
    if (session?.user) {
      setProfile(prev => ({
        ...prev,
        name: session.user?.name || prev.name,
        email: session.user?.email || prev.email,
        role: (session.user as any)?.role || prev.role,
      }));
    }
  }, [session]);

  function handleSave() {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  const userInitials = profile.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <PageShell>
      {/* ── Header ─────────────────────────────────── */}
      <div className="flex items-center gap-2.5 mb-8">
        <div
          className="flex items-center justify-center w-9 h-9 rounded-xl"
          style={{ background: "rgba(99,102,241,0.12)" }}
        >
          <Settings size={18} color="#6366f1" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)] tracking-tight">Settings</h1>
          <p className="text-sm text-[var(--text-muted)]">Manage your account and preferences</p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* ── Sidebar nav ───────────────── */}
        <nav className="flex lg:flex-col gap-1 lg:w-56 shrink-0">
          {SECTIONS.map(({ key, label, icon: Icon, description }) => (
            <button
              key={key}
              id={`settings-nav-${key}`}
              onClick={() => setActiveSection(key)}
              className="flex items-center gap-3 px-3.5 py-3 rounded-xl text-left transition-all w-full"
              style={
                activeSection === key
                  ? { background: "rgba(99,102,241,0.1)", color: "#6366f1" }
                  : { color: "var(--text-secondary)" }
              }
            >
              <Icon size={16} />
              <div className="flex-1 min-w-0 hidden sm:block lg:block">
                <p className="text-sm font-semibold leading-none mb-0.5">{label}</p>
                <p className="text-[10px] text-[var(--text-muted)] truncate">{description}</p>
              </div>
              <ChevronRight size={13} className="hidden lg:block opacity-50" />
            </button>
          ))}

          {/* Danger zone */}
          <div className="hidden lg:block mt-auto pt-4 border-t" style={{ borderColor: "var(--border-default)" }}>
            <button className="flex items-center gap-2 px-3.5 py-2.5 w-full rounded-xl text-sm font-medium text-[var(--text-muted)] hover:text-red-500 hover:bg-red-500/8 transition-all">
              <LogOut size={15} />
              Sign out
            </button>
          </div>
        </nav>

        {/* ── Content panel ─────────────── */}
        <div
          className="flex-1 rounded-2xl p-6 border"
          style={{
            background: "var(--bg-surface)",
            borderColor: "var(--border-default)",
            boxShadow: "var(--shadow-card)",
          }}
        >
          {/* ── Profile ──────────────────────────── */}
          {activeSection === "profile" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-base font-bold text-[var(--text-primary)] mb-0.5">Profile Information</h2>
                <p className="text-xs text-[var(--text-muted)]">Update your personal details and public profile</p>
              </div>

              {/* Avatar */}
              <div className="flex items-center gap-5">
                <div className="relative">
                  {session?.user?.image ? (
                    <img
                      src={session.user.image}
                      alt={profile.name}
                      className="w-18 h-18 rounded-2xl object-cover shadow-lg"
                      style={{ width: 72, height: 72 }}
                    />
                  ) : (
                    <div
                      className="w-18 h-18 rounded-2xl flex items-center justify-center text-2xl font-bold text-white shadow-lg"
                      style={{ background: "var(--brand-gradient)", width: 72, height: 72 }}
                    >
                      {userInitials}
                    </div>
                  )}
                  <button
                    className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center text-white shadow-md"
                    style={{ background: "var(--brand-gradient)" }}
                    aria-label="Change avatar"
                  >
                    <Camera size={12} />
                  </button>
                </div>
                <div>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">{profile.name}</p>
                  <p className="text-xs text-[var(--text-muted)]">{profile.email}</p>
                  <button className="mt-1.5 text-xs font-medium text-[var(--brand-primary)] hover:underline">
                    Change photo
                  </button>
                </div>
              </div>

              {/* Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { id: "prof-name", label: "Full name", value: profile.name, key: "name" as keyof typeof profile },
                  { id: "prof-email", label: "Email address", value: profile.email, key: "email" as keyof typeof profile },
                  { id: "prof-role", label: "Role", value: profile.role, key: "role" as keyof typeof profile },
                ].map(({ id, label, value, key }) => (
                  <div key={id}>
                    <label htmlFor={id} className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5 uppercase tracking-wide">
                      {label}
                    </label>
                    <input
                      id={id}
                      type="text"
                      value={value}
                      onChange={(e) => setProfile((p) => ({ ...p, [key]: e.target.value }))}
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border bg-[var(--bg-elevated)] text-[var(--text-primary)] border-[var(--border-default)] focus:border-[var(--border-focus)] focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all"
                    />
                  </div>
                ))}
                <div className="sm:col-span-2">
                  <label htmlFor="prof-bio" className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5 uppercase tracking-wide">
                    Bio
                  </label>
                  <textarea
                    id="prof-bio"
                    rows={3}
                    value={profile.bio}
                    onChange={(e) => setProfile((p) => ({ ...p, bio: e.target.value }))}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border bg-[var(--bg-elevated)] text-[var(--text-primary)] border-[var(--border-default)] focus:border-[var(--border-focus)] focus:ring-2 focus:ring-indigo-500/20 outline-none resize-none transition-all"
                  />
                </div>
              </div>
              <SaveButton saved={saved} onClick={handleSave} />
            </div>
          )}

          {/* ── Appearance ───────────────────────── */}
          {activeSection === "appearance" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-base font-bold text-[var(--text-primary)] mb-0.5">Appearance</h2>
                <p className="text-xs text-[var(--text-muted)]">Customize how TaskFlow looks for you</p>
              </div>

              <div>
                <p className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wide mb-3">Theme</p>
                <div className="grid grid-cols-3 gap-3">
                  {THEME_OPTIONS.map(({ value, label, icon: Icon }) => (
                    <button
                      key={value}
                      onClick={() => setTheme(value)}
                      id={`theme-${value}`}
                      className="flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all"
                      style={{
                        borderColor: theme === value ? "#6366f1" : "var(--border-default)",
                        background: theme === value ? "rgba(99,102,241,0.07)" : "var(--bg-elevated)",
                      }}
                    >
                      <Icon size={22} color={theme === value ? "#6366f1" : "var(--text-muted)"} />
                      <span className="text-xs font-semibold" style={{ color: theme === value ? "#6366f1" : "var(--text-muted)" }}>
                        {label}
                      </span>
                      {theme === value && (
                        <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#6366f1" }} />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wide mb-3">Language & Region</p>
                <div className="relative">
                  <Globe size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none" />
                  <select
                    id="lang-select"
                    className="w-full pl-8 pr-4 py-2.5 text-sm rounded-xl border bg-[var(--bg-elevated)] text-[var(--text-primary)] border-[var(--border-default)] focus:border-[var(--border-focus)] outline-none cursor-pointer appearance-none"
                  >
                    <option>English (US)</option>
                    <option>English (UK)</option>
                    <option>Spanish</option>
                    <option>French</option>
                  </select>
                </div>
              </div>
              <SaveButton saved={saved} onClick={handleSave} />
            </div>
          )}

          {/* ── Notifications ────────────────────── */}
          {activeSection === "notifications" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-base font-bold text-[var(--text-primary)] mb-0.5">Notifications</h2>
                <p className="text-xs text-[var(--text-muted)]">Choose what you want to be notified about</p>
              </div>

              <div className="space-y-3">
                {NOTIFICATION_PREFS.map(({ id, label, desc, icon: Icon }) => (
                  <div
                    key={id}
                    className="flex items-center justify-between gap-4 p-4 rounded-xl border"
                    style={{ borderColor: "var(--border-default)", background: "var(--bg-elevated)" }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "rgba(99,102,241,0.1)" }}>
                        <Icon size={15} color="#6366f1" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[var(--text-primary)]">{label}</p>
                        <p className="text-xs text-[var(--text-muted)]">{desc}</p>
                      </div>
                    </div>
                    <Toggle
                      on={notifToggles[id]}
                      onToggle={() =>
                        setNotifToggles((prev) => ({ ...prev, [id]: !prev[id] }))
                      }
                    />
                  </div>
                ))}
              </div>
              <SaveButton saved={saved} onClick={handleSave} />
            </div>
          )}

          {/* ── Security ─────────────────────────── */}
          {activeSection === "security" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-base font-bold text-[var(--text-primary)] mb-0.5">Security</h2>
                <p className="text-xs text-[var(--text-muted)]">Manage your password and account security settings</p>
              </div>

              {/* Change password */}
              <div className="space-y-3">
                <p className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wide">Change Password</p>
                {[
                  { id: "cur-pass", label: "Current password" },
                  { id: "new-pass", label: "New password" },
                  { id: "conf-pass", label: "Confirm new password" },
                ].map(({ id, label }) => (
                  <div key={id}>
                    <label htmlFor={id} className="block text-xs text-[var(--text-muted)] mb-1.5">
                      {label}
                    </label>
                    <div className="relative">
                      <Lock size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
                      <input
                        id={id}
                        type="password"
                        placeholder="••••••••"
                        className="w-full pl-8 pr-4 py-2.5 text-sm rounded-xl border bg-[var(--bg-elevated)] text-[var(--text-primary)] border-[var(--border-default)] focus:border-[var(--border-focus)] focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <SaveButton saved={saved} onClick={handleSave} label="Update Password" />

              {/* Danger zone */}
              <div className="pt-5 border-t" style={{ borderColor: "var(--border-default)" }}>
                <p className="text-xs font-semibold text-red-500 uppercase tracking-wide mb-3">Danger Zone</p>
                <div className="p-4 rounded-xl border border-red-500/20" style={{ background: "rgba(239,68,68,0.04)" }}>
                  <p className="text-sm font-semibold text-[var(--text-primary)] mb-1">Delete Account</p>
                  <p className="text-xs text-[var(--text-muted)] mb-3 leading-relaxed">
                    Once deleted, all your data will be permanently removed. This action cannot be undone.
                  </p>
                  <button
                    id="delete-account-btn"
                    className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-red-500 rounded-xl border border-red-500/30 hover:bg-red-500/10 transition-all"
                  >
                    <Trash2 size={14} />
                    Delete my account
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </PageShell>
  );
}

function SaveButton({ saved, onClick, label = "Save Changes" }: { saved: boolean; onClick: () => void; label?: string }) {
  return (
    <button
      onClick={onClick}
      id="settings-save-btn"
      className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white rounded-xl hover:opacity-90 active:scale-95 transition-all"
      style={{ background: saved ? "linear-gradient(135deg, #10b981, #059669)" : "var(--brand-gradient)" }}
    >
      {saved ? <CheckCircle2 size={15} /> : <Save size={15} />}
      {saved ? "Saved!" : label}
    </button>
  );
}

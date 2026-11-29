"use client";

import { useEffect, useState } from "react";

const SOURCE_LABELS = {
  supabase: "Supabase database",
  local: "local file on the server",
  defaults: "built-in defaults",
};

export default function SettingsForm() {
  const [form, setForm] = useState(null);
  const [source, setSource] = useState("");
  const [usingDefaultPassword, setUsingDefaultPassword] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/settings")
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("load"))))
      .then((data) => {
        if (!active) return;
        setForm(data.settings);
        setSource(data.source || "");
        setUsingDefaultPassword(Boolean(data.usingDefaultPassword));
      })
      .catch(() => {
        if (active) setError("The settings could not be loaded. Please refresh the page.");
      });
    return () => {
      active = false;
    };
  }, []);

  function set(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function onSave(e) {
    e.preventDefault();
    setError("");
    setNotice("");
    setSaving(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "The settings could not be saved. Please try again.");
        setSaving(false);
        return;
      }
      setForm(data.settings);
      setSource(data.source || source);
      setNotice("Settings saved. The public site picks them up within about a minute.");
    } catch {
      setError("The settings could not be saved. Please try again.");
    }
    setSaving(false);
  }

  if (!form) {
    return error ? (
      <p className="adm-error adm-banner">{error}</p>
    ) : (
      <p className="adm-loading">Loading settings…</p>
    );
  }

  return (
    <>
      <div className="adm-page-head">
        <div>
          <h1>Site Settings</h1>
          <p className="adm-page-sub">
            The name and wording shown across the public site.
          </p>
        </div>
      </div>

      {error && <p className="adm-error adm-banner">{error}</p>}
      {notice && <p className="adm-success adm-banner">{notice}</p>}
      {usingDefaultPassword && (
        <p className="adm-error adm-banner">
          The panel is still using the default password. Set the
          ADMIN_PASSWORD environment variable in Vercel and redeploy to use
          your own — see ADMIN-SETUP.md.
        </p>
      )}

      <form onSubmit={onSave} className="adm-editor" style={{ maxWidth: 720 }}>
        <section className="adm-card" style={{ paddingBottom: 20 }}>
          <h2>Brand</h2>
          <label className="adm-field">
            <span>Site name</span>
            <input
              type="text"
              value={form.siteName}
              onChange={(e) => set("siteName", e.target.value)}
              placeholder="Stackloria"
              required
            />
          </label>
          <label className="adm-field">
            <span>Tagline — shown next to the site name in page titles</span>
            <input
              type="text"
              value={form.tagline}
              onChange={(e) => set("tagline", e.target.value)}
              placeholder="AI Tool News, Tests & Rankings for Creators"
            />
          </label>
          <label className="adm-field">
            <span>Site description — the summary search engines show</span>
            <textarea
              rows={4}
              value={form.description}
              onChange={(e) => set("description", e.target.value)}
              placeholder="What this site is, in one or two sentences…"
            />
          </label>
          <div className="adm-head-actions" style={{ marginLeft: 0 }}>
            <button type="submit" className="btn btn-blue" disabled={saving}>
              {saving ? "Saving…" : "Save settings"}
            </button>
          </div>
        </section>
      </form>

      {source && (
        <p className="adm-footnote">
          Settings are stored in: {SOURCE_LABELS[source] || source}. Post and
          setting changes appear on the public site within about a minute —
          no redeploy needed.
        </p>
      )}
    </>
  );
}

"use client";

import { useState } from "react";

export default function AdminLoginForm() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(event.currentTarget);
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: String(formData.get("username")),
        password: String(formData.get("password"))
      })
    });

    setLoading(false);

    if (!response.ok) {
      const payload = await response.json().catch(() => ({}));
      setError(payload.error || "Login failed.");
      return;
    }

    window.location.href = "/admin";
  }

  return (
    <form className="inquiry-form compact-form login-form" onSubmit={handleSubmit}>
      <p className="eyebrow">Admin access</p>
      <h1>Sign in to manage catalog and orders.</h1>
      <label>
        <span>Username</span>
        <input type="text" name="username" defaultValue="admin" required />
      </label>
      <label>
        <span>Password</span>
        <input type="password" name="password" required />
      </label>
      <button className="primary-button full-width" type="submit" disabled={loading}>
        {loading ? "Signing in..." : "Sign in"}
      </button>
      {error ? <p className="form-response">{error}</p> : null}
    </form>
  );
}

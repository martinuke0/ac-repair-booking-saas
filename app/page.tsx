"use client";

import { useState } from "react";

export default function Home() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    issue: "AC not cooling",
    urgency: "same-day",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // In production: POST to /api/book or email service
    console.log("Booking:", form);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <main style={{ maxWidth: 600, margin: "40px auto", padding: 20, fontFamily: "system-ui" }}>
        <h1>Booking Request Received</h1>
        <p>We'll call you within 15 minutes to confirm your appointment.</p>
        <p>Service area focus: New Brunswick, NJ / Phoenix, AZ / high-demand HVAC markets.</p>
      </main>
    );
  }

  return (
    <main style={{ maxWidth: 600, margin: "40px auto", padding: 20, fontFamily: "system-ui" }}>
      <h1>Book AC Repair Now</h1>
      <p>High demand markets. Fast response. Same-day available.</p>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <input
          placeholder="Full Name"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          style={{ padding: 10, fontSize: 16 }}
        />
        <input
          placeholder="Phone"
          type="tel"
          required
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          style={{ padding: 10, fontSize: 16 }}
        />
        <input
          placeholder="Address / Zip"
          required
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
          style={{ padding: 10, fontSize: 16 }}
        />
        <select
          value={form.issue}
          onChange={(e) => setForm({ ...form, issue: e.target.value })}
          style={{ padding: 10, fontSize: 16 }}
        >
          <option>AC not cooling</option>
          <option>No power / unit dead</option>
          <option>Strange noises</option>
          <option>Leaking / water</option>
          <option>Maintenance / tune-up</option>
        </select>
        <select
          value={form.urgency}
          onChange={(e) => setForm({ ...form, urgency: e.target.value })}
          style={{ padding: 10, fontSize: 16 }}
        >
          <option value="same-day">Same-day emergency</option>
          <option value="next-day">Next day</option>
          <option value="this-week">This week</option>
        </select>
        <button type="submit" style={{ padding: 12, fontSize: 18, background: "#0066cc", color: "white", border: "none", borderRadius: 6 }}>
          Request Booking
        </button>
      </form>
      <p style={{ marginTop: 20, fontSize: 14, color: "#666" }}>
        Targeting underserved markets where demand exceeds supply (Town Demand 2026 data).
      </p>
    </main>
  );
}

"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function ApplyPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    amount: "",
    fundingType: "event",
    location: "",
    dates: ""
  });

  useEffect(() => {
    const currentUser = localStorage.getItem("currentUser");
    if (!currentUser) {
      router.push("/auth/signin");
      return;
    }
    setUser(JSON.parse(currentUser));
  }, [router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const applications = JSON.parse(localStorage.getItem("applications") || "[]");
    const newApp = {
      id: Date.now().toString(),
      builderId: user.id,
      builderName: user.name,
      ...formData,
      amount: parseFloat(formData.amount),
      status: "draft",
      createdAt: new Date().toISOString()
    };

    applications.push(newApp);
    localStorage.setItem("applications", JSON.stringify(applications));

    router.push("/dashboard/builder");
    setLoading(false);
  };

  if (!user) return <div>Loading...</div>;

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f6f7f8" }}>
      {/* Header */}
      <header style={{ padding: "24px 40px", borderBottom: "1px solid #ddd", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Link href="/" style={{ fontSize: "24px", fontFamily: "var(--font-display)", textDecoration: "none", color: "#0f0f0f" }}>Stellar Grassroots</Link>
        <button onClick={() => { localStorage.removeItem("currentUser"); router.push("/"); }} style={{ backgroundColor: "#fdda24", color: "#0f0f0f" }}>Sign Out</button>
      </header>

      {/* Main */}
      <main style={{ maxWidth: "600px", margin: "0 auto", padding: "40px 20px" }}>
        <Link href="/dashboard/builder" style={{ color: "#fdda24", marginBottom: "24px", display: "inline-block" }}>← Back to Dashboard</Link>
        
        <h1 style={{ fontSize: "32px", fontFamily: "var(--font-display)", marginBottom: "8px" }}>Apply for Funding</h1>
        <p style={{ color: "#666", marginBottom: "32px" }}>Fill out the form below to submit your application</p>

        <form onSubmit={handleSubmit} style={{ backgroundColor: "white", padding: "40px", borderRadius: "8px" }}>
          <div style={{ marginBottom: "24px" }}>
            <label style={{ display: "block", marginBottom: "8px", fontSize: "14px", fontWeight: "500" }}>Event Title</label>
            <input type="text" required value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} placeholder="What is your event?" style={{ width: "100%", padding: "10px 12px", fontSize: "14px", border: "1px solid #ddd", borderRadius: "4px", boxSizing: "border-box" }} />
          </div>

          <div style={{ marginBottom: "24px" }}>
            <label style={{ display: "block", marginBottom: "8px", fontSize: "14px", fontWeight: "500" }}>Description</label>
            <textarea required value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} placeholder="Tell us about your event..." style={{ width: "100%", padding: "10px 12px", fontSize: "14px", border: "1px solid #ddd", borderRadius: "4px", boxSizing: "border-box", minHeight: "120px" }} />
          </div>

          <div style={{ marginBottom: "24px" }}>
            <label style={{ display: "block", marginBottom: "8px", fontSize: "14px", fontWeight: "500" }}>Funding Type</label>
            <select value={formData.fundingType} onChange={(e) => setFormData({ ...formData, fundingType: e.target.value })} style={{ width: "100%", padding: "10px 12px", fontSize: "14px", border: "1px solid #ddd", borderRadius: "4px", boxSizing: "border-box" }}>
              <option value="event">Event / Hackathon</option>
              <option value="workshop">Workshop / Meetup</option>
              <option value="content">Educational Content</option>
              <option value="marketing">Marketing Campaign</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div style={{ marginBottom: "24px" }}>
            <label style={{ display: "block", marginBottom: "8px", fontSize: "14px", fontWeight: "500" }}>Location</label>
            <input type="text" required value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} placeholder="Where is the event?" style={{ width: "100%", padding: "10px 12px", fontSize: "14px", border: "1px solid #ddd", borderRadius: "4px", boxSizing: "border-box" }} />
          </div>

          <div style={{ marginBottom: "24px" }}>
            <label style={{ display: "block", marginBottom: "8px", fontSize: "14px", fontWeight: "500" }}>Event Dates</label>
            <input type="text" required value={formData.dates} onChange={(e) => setFormData({ ...formData, dates: e.target.value })} placeholder="e.g., June 15-17, 2026" style={{ width: "100%", padding: "10px 12px", fontSize: "14px", border: "1px solid #ddd", borderRadius: "4px", boxSizing: "border-box" }} />
          </div>

          <div style={{ marginBottom: "24px" }}>
            <label style={{ display: "block", marginBottom: "8px", fontSize: "14px", fontWeight: "500" }}>Funding Requested (USD)</label>
            <input type="number" required min="1" max="10000" value={formData.amount} onChange={(e) => setFormData({ ...formData, amount: e.target.value })} placeholder="1 - 10000" style={{ width: "100%", padding: "10px 12px", fontSize: "14px", border: "1px solid #ddd", borderRadius: "4px", boxSizing: "border-box" }} />
          </div>

          <button type="submit" disabled={loading} style={{ width: "100%", padding: "12px", backgroundColor: "#fdda24", color: "#0f0f0f", border: "none", borderRadius: "999px", fontSize: "14px", fontWeight: "600", cursor: "pointer", opacity: loading ? 0.6 : 1 }}>
            {loading ? "Submitting..." : "Submit Application"}
          </button>
        </form>
      </main>
    </div>
  );
}

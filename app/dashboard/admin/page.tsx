"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AdminDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [applications, setApplications] = useState<any[]>([]);

  useEffect(() => {
    const currentUser = localStorage.getItem("currentUser");
    if (!currentUser) {
      router.push("/auth/signin");
      return;
    }
    const userData = JSON.parse(currentUser);
    if (userData.role !== "admin") {
      router.push("/dashboard/builder");
      return;
    }
    setUser(userData);

    // Load all applications for review
    const allApps = JSON.parse(localStorage.getItem("applications") || "[]");
    setApplications(allApps.filter((app: any) => app.status === "submitted" || app.status === "under_review"));
  }, [router]);

  if (!user) return <div>Loading...</div>;

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f6f7f8" }}>
      {/* Header */}
      <header style={{ padding: "24px 40px", borderBottom: "1px solid #ddd", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1 style={{ fontSize: "24px", fontFamily: "var(--font-display)" }}>Stellar Grassroots Admin</h1>
        <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
          <span>Welcome, {user.name}</span>
          <button onClick={() => { localStorage.removeItem("currentUser"); router.push("/"); }} style={{ backgroundColor: "#fdda24", color: "#0f0f0f" }}>Sign Out</button>
        </div>
      </header>

      {/* Main */}
      <main style={{ maxWidth: "1200px", margin: "0 auto", padding: "40px" }}>
        <h2 style={{ fontSize: "32px", fontFamily: "var(--font-display)", marginBottom: "40px" }}>Review Queue</h2>

        {applications.length === 0 ? (
          <div style={{ backgroundColor: "white", padding: "40px", borderRadius: "8px", textAlign: "center" }}>
            <p style={{ color: "#999" }}>No applications to review</p>
          </div>
        ) : (
          <div style={{ display: "grid", gap: "16px" }}>
            {applications.map((app: any) => (
              <div key={app.id} style={{ backgroundColor: "white", padding: "24px", borderRadius: "8px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <h3 style={{ fontFamily: "var(--font-display)", marginBottom: "8px" }}>{app.title}</h3>
                  <p style={{ color: "#666", fontSize: "14px" }}>By {app.builderName} • Requesting ${app.amount}</p>
                </div>
                <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
                  <span style={{ backgroundColor: app.status === "submitted" ? "#fdda24" : "#lavender", color: "#0f0f0f", padding: "6px 12px", borderRadius: "999px", fontSize: "12px", fontWeight: "600" }}>
                    {app.status}
                  </span>
                  <Link href={`/review/${app.id}`} style={{ backgroundColor: "#fdda24", color: "#0f0f0f", padding: "8px 16px", borderRadius: "999px", textDecoration: "none", fontWeight: "600", fontSize: "14px" }}>
                    Review
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

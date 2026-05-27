import Link from "next/link";

export default function Home() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      {/* Header */}
      <header style={{ 
        padding: "24px 40px", 
        display: "flex", 
        justifyContent: "space-between",
        alignItems: "center",
        borderBottom: "1px solid #eee"
      }}>
        <h1 style={{ fontSize: "24px", fontFamily: "var(--font-display)" }}>
          Stellar Grassroots
        </h1>
        <div style={{ display: "flex", gap: "16px" }}>
          <Link href="/auth/signin" style={{ color: "#0f0f0f", textDecoration: "none" }}>
            Sign In
          </Link>
          <Link href="/auth/signup" style={{
            backgroundColor: "#fdda24",
            color: "#0f0f0f",
            padding: "10px 20px",
            borderRadius: "999px",
            textDecoration: "none",
            fontWeight: "600"
          }}>
            Get Started
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: "60px 40px",
        backgroundColor: "#f6f7f8"
      }}>
        <h2 style={{
          fontSize: "48px",
          fontFamily: "var(--font-display)",
          marginBottom: "16px",
          maxWidth: "600px"
        }}>
          Fund Your Community Events
        </h2>
        <p style={{
          fontSize: "18px",
          color: "#666",
          marginBottom: "32px",
          maxWidth: "600px"
        }}>
          Stellar Grassroots provides rapid funding for community builders to bring their events to life.
        </p>
        <Link href="/auth/signup" style={{
          backgroundColor: "#fdda24",
          color: "#0f0f0f",
          padding: "16px 32px",
          borderRadius: "999px",
          textDecoration: "none",
          fontWeight: "600",
          fontSize: "16px"
        }}>
          Apply for Funding
        </Link>
      </section>

      {/* Features */}
      <section style={{ padding: "60px 40px", maxWidth: "1200px", margin: "0 auto", width: "100%" }}>
        <h3 style={{ fontSize: "32px", fontFamily: "var(--font-display)", marginBottom: "40px" }}>
          How It Works
        </h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "32px" }}>
          <div style={{ padding: "24px", backgroundColor: "#fff", borderRadius: "8px", boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
            <h4 style={{ fontFamily: "var(--font-display)", marginBottom: "12px" }}>1. Apply</h4>
            <p style={{ color: "#666", lineHeight: "1.6" }}>
              Submit your event details and funding request. We review applications on a rolling basis.
            </p>
          </div>
          <div style={{ padding: "24px", backgroundColor: "#fff", borderRadius: "8px", boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
            <h4 style={{ fontFamily: "var(--font-display)", marginBottom: "12px" }}>2. Review</h4>
            <p style={{ color: "#666", lineHeight: "1.6" }}>
              Our team scores your application on impact, feasibility, and community value. Decisions in 2 weeks.
            </p>
          </div>
          <div style={{ padding: "24px", backgroundColor: "#fff", borderRadius: "8px", boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
            <h4 style={{ fontFamily: "var(--font-display)", marginBottom: "12px" }}>3. Fund</h4>
            <p style={{ color: "#666", lineHeight: "1.6" }}>
              Get 100% upfront funding approved. Run your event. Submit results. Keep the impact flowing.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: "40px", textAlign: "center", borderTop: "1px solid #eee", color: "#999" }}>
        <p>Stellar Grassroots. Making community events possible.</p>
      </footer>
    </div>
  );
}

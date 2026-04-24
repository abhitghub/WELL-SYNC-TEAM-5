import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; // Use standard router navigation
import { useAuth } from "../context/AuthContext";
import { Card } from "../components/ui/Card";
import { HeroCard } from "../components/ui/HeroCard";
import { Pill } from "../components/ui/Pill";
import { Button } from "../components/ui/Button";
import { ActionBar } from "../components/ui/ActionBar";
import DailyQuote from "../components/DailyQuote";
import HealthTips from "../components/HealthTips";

export default function Dashboard() {
  const navigate = useNavigate(); // Initialize navigate function
  const { user, session } = useAuth();
  const [profile, setProfile] = useState(null);
  const [hospitals, setHospitals] = useState([]);
  const [hospitalError, setHospitalError] = useState("");
  const [activeView, setActiveView] = useState("overview");

  useEffect(() => {
    if (!user || !session) return;

    const fetchOptions = {
      headers: { 'Authorization': `Bearer ${session.access_token}` }
    };

    // 1. Fetch Profile
    fetch(`http://127.0.0.1:5008/api/profile/me`, fetchOptions)
      .then((res) => {
        if (!res.ok) throw new Error("Profile not found");
        return res.json();
      })
      .then((data) => setProfile(data))
      .catch((e) => {
        setProfile({ bloodGroup: 'N/A', allergies: [], conditions: [] });
      });

    // 2. Fetch Hospitals
    fetch("http://127.0.0.1:5008/api/hospitals", fetchOptions)
      .then((res) => {
        if (!res.ok) throw new Error("Could not load hospital data.");
        return res.json();
      })
      .then((data) => {
        setHospitals(data.hospitals || []);
        setHospitalError("");
      })
      .catch((e) => setHospitalError(e.message));
  }, [user, session]);

  if (!user) return (
    <div style={{ textAlign: "center", padding: 100 }}>
      <h2 style={{ color: "#fff" }}>Please log in to access your portal</h2>
      <Button onClick={() => navigate('/login')} style={{ marginTop: 20 }}>Go to Login</Button>
    </div>
  );

  const sections = [
    { label: "Blood Group", value: profile?.bloodGroup || "N/A" },
    { label: "Active Allergies", value: profile?.allergies?.length || 0 },
    { label: "Nearby Hospitals", value: hospitals.length || 0 },
  ];

  const nearby = hospitals.slice(0, 4);

  return (
    <div className="dashboard-page stack">
      <div className="page-header">
        <div>
          <span className="eyebrow">Secure Patient Portal</span>
          <h1 className="page-title">Welcome, {user.user_metadata?.full_name || user.email?.split('@')[0]}</h1>
          <p className="text-muted">Your health summary and nearby medical resources.</p>
        </div>
        <div className="avatar">{(user.user_metadata?.full_name?.[0] || user.email?.[0]).toUpperCase()}</div>
      </div>

      <div className="row" style={{ gap: 12, flexWrap: "wrap" }}>
        <Pill active={activeView === "overview"} onClick={() => setActiveView("overview")}>Overview</Pill>
        <Pill active={activeView === "hospitals"} onClick={() => navigate('/hospitals')}>Hospitals</Pill>
        <Pill active={activeView === "emergency"} onClick={() => navigate('/emergency')}>Emergency</Pill>
      </div>

      <div className="hero-carousel">
        <HeroCard
          label="Profile"
          title="Health Profile"
          subtitle="Manage your blood group, allergies, and conditions."
          image="/assets/images/profile_card.png"
          cta="Update Profile"
          onAction={() => navigate("/profile")}
        />
        <HeroCard
          label="Locate"
          title="Hospital Directory"
          subtitle="Find facilities with 24/7 emergency support."
          image="/assets/images/hospital_card.png"
          cta="Explore"
          onAction={() => navigate("/hospitals")}
        />
        <HeroCard
          label="Alert"
          title="Emergency Help"
          subtitle="Connect with active emergency response teams."
          image="/assets/images/emergency_card.png"
          cta="Get Help"
          onAction={() => navigate("/emergency")}
          className="hero-card-danger"
        />
        <HeroCard
          label="History"
          title="Visit Records"
          subtitle="Review your past hospital visits and logs."
          image="/assets/images/history_card.png"
          cta="View"
          onAction={() => navigate("/logs")}
        />
      </div>

      <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", marginTop: 32 }}>
        {sections.map((item) => (
          <Card key={item.label} style={{ padding: 24, background: 'rgba(255,255,255,0.02)' }}>
            <p className="eyebrow" style={{ marginBottom: 12, color: '#94a3b8' }}>{item.label}</p>
            <h3 style={{ margin: 0, fontSize: 24, fontWeight: 800 }}>{item.value}</h3>
          </Card>
        ))}
      </div>

      <DailyQuote />
      <HealthTips />

      <div className="section-head" style={{ marginTop: 48 }}>
        <h2>Nearby Facilities</h2>
        <span className="badge">{hospitals.length} available</span>
      </div>

      {hospitalError ? (
        <div style={{ padding: 32, background: 'rgba(239,68,68,0.05)', border: '1px solid rgba(239,68,68,0.1)', borderRadius: 24, textAlign: 'center' }}>
          <p style={{ color: '#f87171', margin: 0 }}>⚠️ {hospitalError}</p>
        </div>
      ) : (
        <div className="hospital-list">
          {hospitals.length > 0 ? nearby.map((hospital) => (
            <Card key={hospital.id || hospital._id} className="hospital-card" style={{ background: 'rgba(255,255,255,0.02)' }}>
              <div className="section-head" style={{ marginBottom: 16 }}>
                <div>
                  <h3 style={{ margin: 0 }}>{hospital.name}</h3>
                  <p className="text-muted" style={{ margin: "4px 0 0" }}>{hospital.locality}</p>
                </div>
                <span className="badge" style={{ background: hospital.emergency ? 'rgba(239,68,68,0.1)' : 'rgba(255,255,255,0.05)', color: hospital.emergency ? '#f87171' : '#fff' }}>
                  {hospital.emergency ? "Emergency" : "General"}
                </span>
              </div>
              <div className="hospital-meta">
                <span>{hospital.distanceKm || '0'} km away</span>
                <span>{hospital.emergency ? "24/7" : "Daylight Hours"}</span>
              </div>
              <div style={{ marginTop: 24, display: "flex", gap: 12 }}>
                <Button variant="ghost" style={{ flex: 1 }}>Details</Button>
                <Button variant="primary" style={{ flex: 1 }}>Directions</Button>
              </div>
            </Card>
          )) : (
            <p className="text-muted">Searching for nearby facilities...</p>
          )}
        </div>
      )}

      <ActionBar>
        <span className="text-muted">Use the cards above to navigate your health portal.</span>
        <Button variant="primary" onClick={() => navigate("/profile")}>Go to Profile</Button>
      </ActionBar>
    </div>
  );
}

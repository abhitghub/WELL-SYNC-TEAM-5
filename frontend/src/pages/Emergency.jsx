import { useAuth } from "../context/AuthContext";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import EmergencyCountdown from "../components/EmergencyCountdown";

export default function Emergency() {
  const { user } = useAuth();

  if (!user) return <p style={{ textAlign: "center" }}>Please login first.</p>;

  return (
    <div className="page-panel">
      <div className="page-header">
        <div>
          <p className="eyebrow">Emergency</p>
          <h1 className="page-title">Critical Care Access</h1>
          <p className="text-muted">Reach hotlines, hospital alerts, and fast-response workflows in one emergency-ready view.</p>
        </div>
      </div>

      <Card className="hero-card hero-card-danger">
        <h2 style={{ margin: 0 }}>Emergency Assistance</h2>
        <p className="text-muted" style={{ margin: "12px 0 0" }}>
          Immediate help when every second matters. Use the hotline cards and quick alert tools below.
        </p>
        <div style={{ marginTop: 22, display: "flex", flexWrap: "wrap", gap: 12 }}>
          <Button variant="primary">Call 108</Button>
          <Button variant="ghost">Open Alert</Button>
        </div>
      </Card>

      <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
        <Card style={{ background: "linear-gradient(135deg, #fee2e2, #fef2f2)", borderColor: "rgba(239, 68, 68, 0.16)" }}>
          <p className="eyebrow">Hotline</p>
          <h3 style={{ margin: "10px 0 0" }}>State Ambulance</h3>
          <p className="text-muted" style={{ margin: "8px 0 0" }}>Call 108 for fast medical transport.</p>
          <div style={{ marginTop: 14 }}>
            <Button variant="primary">Dial 108</Button>
          </div>
        </Card>

        <Card style={{ background: "linear-gradient(135deg, #fff7ed, #ffedd5)", borderColor: "rgba(251, 146, 60, 0.16)" }}>
          <p className="eyebrow">Pharmacy</p>
          <h3 style={{ margin: "10px 0 0" }}>Nearest Pharmacy</h3>
          <p className="text-muted" style={{ margin: "8px 0 0" }}>24/7 medicine pickup and urgent prescriptions.</p>
          <div style={{ marginTop: 14 }}>
            <Button variant="ghost">Browse</Button>
          </div>
        </Card>
      </div>

      <Card style={{ marginTop: 22 }}>
        <h3 style={{ margin: 0 }}>Emergency Drill</h3>
        <p className="text-muted" style={{ margin: "10px 0 0" }}>Simulate an emergency alert and test your response flow.</p>
        <EmergencyCountdown onTriggered={() => alert("Emergency drill complete.")} />
      </Card>
    </div>
  );
}

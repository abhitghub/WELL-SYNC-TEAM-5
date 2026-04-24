import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Pill } from "../components/ui/Pill";
import { Input } from "../components/ui/Input";

export default function Profile() {
  const { user, session } = useAuth();
  const [profile, setProfile] = useState(null);
  const [err, setErr] = useState("");
  const [saveMsg, setSaveMsg] = useState("");
  const [editMode, setEditMode] = useState(false);
  const [activeTab, setActiveTab] = useState("summary");
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    bloodGroup: "",
    height: "",
    weight: "",
    allergies: "",
    conditions: ""
  });

  const fetchOptions = {
    headers: {
      'Authorization': `Bearer ${session?.access_token}`,
      'Content-Type': 'application/json'
    }
  };

  const loadProfile = async () => {
    if (!session) return;
    try {
      setLoading(true);
      const res = await fetch(`http://127.0.0.1:5008/api/profile/me`, fetchOptions);
      const data = await res.json();
      if (!res.ok) {
        // If 404, it means profile hasn't been created yet
        if (res.status === 404) {
          setProfile({ allergies: [], conditions: [], bloodGroup: "N/A", height: 0, weight: 0 });
          return;
        }
        throw new Error(data.error || "Failed to load profile");
      }
      setProfile(data);
    } catch (e) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
  }, [session]);

  useEffect(() => {
    if (!profile) return;
    setForm({
      bloodGroup: profile.bloodGroup || "",
      height: profile.height || "",
      weight: profile.weight || "",
      allergies: (profile.allergies || []).join(", "),
      conditions: (profile.conditions || []).join(", ")
    });
  }, [profile]);

  const saveProfile = async (e) => {
    e.preventDefault();
    setErr("");
    setSaveMsg("");
    setLoading(true);

    const payload = {
      bloodGroup: form.bloodGroup.trim(),
      height: Number(form.height) || 0,
      weight: Number(form.weight) || 0,
      allergies: form.allergies.split(",").map(i => i.trim()).filter(Boolean),
      conditions: form.conditions.split(",").map(i => i.trim()).filter(Boolean)
    };

    try {
      const res = await fetch(`http://127.0.0.1:5008/api/profile/update`, {
        method: "POST",
        ...fetchOptions,
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update profile");
      setProfile(data.profile);
      setEditMode(false);
      setSaveMsg("Profile updated successfully! ✅");
    } catch (error) {
      setErr(error.message);
    } finally {
      setLoading(false);
    }
  };

  if (!user) return <div style={{ textAlign: "center", padding: 50 }}>Please login to view your profile.</div>;
  if (loading && !profile) return <div style={{ textAlign: "center", padding: 50 }}>Synchronizing your health record...</div>;

  let bmi = 0;
  let bmiStatus = "N/A";
  let bmiColor = "var(--text-muted)";

  if (profile?.height && profile?.weight) {
    const heightM = profile.height / 100;
    bmi = (profile.weight / (heightM * heightM)).toFixed(1);
    if (bmi < 18.5) {
      bmiStatus = "Underweight";
      bmiColor = "#fb923c";
    } else if (bmi >= 18.5 && bmi <= 24.9) {
      bmiStatus = "Normal";
      bmiColor = "#10b981";
    } else if (bmi >= 25 && bmi <= 29.9) {
      bmiStatus = "Overweight";
      bmiColor = "#fb923c";
    } else {
      bmiStatus = "Obese / Danger Excess";
      bmiColor = "#ef4444";
    }
  }

  return (
    <div className="page-panel stack">
      <div className="page-header">
        <div>
          <span className="eyebrow">Personal Health Record</span>
          <h1 className="page-title">Profile Identity</h1>
          <p className="text-muted">Managed via secure Supabase identity provider.</p>
        </div>
        <Button variant={editMode ? "ghost" : "primary"} onClick={() => setEditMode(!editMode)}>
          {editMode ? "Cancel Changes" : "Edit Profile"}
        </Button>
      </div>

      <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
        <Card style={{ padding: 24, background: 'rgba(255,255,255,0.02)' }}>
          <p className="eyebrow">Patient Name</p>
          <h3 style={{ margin: '8px 0 0' }}>{user.user_metadata?.full_name || 'User'}</h3>
        </Card>
        <Card style={{ padding: 24, background: 'rgba(255,255,255,0.02)' }}>
          <p className="eyebrow">Blood Group</p>
          <h3 style={{ margin: '8px 0 0' }}>{profile?.bloodGroup || "N/A"}</h3>
        </Card>
        <Card style={{ padding: 24, background: 'rgba(255,255,255,0.02)' }}>
          <p className="eyebrow">Vitals</p>
          <h3 style={{ margin: '8px 0 0' }}>{profile?.height || 0}cm / {profile?.weight || 0}kg</h3>
        </Card>
        <Card style={{ padding: 24, background: 'rgba(255,255,255,0.02)' }}>
          <p className="eyebrow">BMI Index</p>
          <h3 style={{ margin: '8px 0 0', display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            {bmi || "-"} 
            {bmi > 0 && <span style={{ fontSize: 13, padding: '4px 10px', borderRadius: 12, background: `${bmiColor}20`, color: bmiColor, fontWeight: 800 }}>{bmiStatus}</span>}
          </h3>
        </Card>
      </div>

      {editMode && (
        <Card className="stack" style={{ marginTop: 24 }}>
          <form onSubmit={saveProfile} className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 20 }}>
            <Input label="Blood Group" name="bloodGroup" value={form.bloodGroup} onChange={(e) => setForm({...form, bloodGroup: e.target.value})} placeholder="e.g. A+" />
            <Input label="Height (cm)" type="number" value={form.height} onChange={(e) => setForm({...form, height: e.target.value})} />
            <Input label="Weight (kg)" type="number" value={form.weight} onChange={(e) => setForm({...form, weight: e.target.value})} />
            <div style={{ gridColumn: '1 / -1' }}>
              <Input label="Allergies (comma separated)" value={form.allergies} onChange={(e) => setForm({...form, allergies: e.target.value})} />
            </div>
            <div style={{ gridColumn: '1 / -1' }}>
              <Input label="Conditions (comma separated)" value={form.conditions} onChange={(e) => setForm({...form, conditions: e.target.value})} />
            </div>
            <div style={{ gridColumn: '1 / -1', display: 'flex', gap: 12 }}>
              <Button type="submit" disabled={loading} style={{ background: '#2563eb' }}>{loading ? 'Saving...' : 'Save Health Data'}</Button>
              <Button type="button" variant="ghost" onClick={() => setEditMode(false)}>Discard</Button>
            </div>
          </form>
        </Card>
      )}

      {saveMsg && <p style={{ color: '#10b981', fontWeight: 600 }}>{saveMsg}</p>}
      {err && <p style={{ color: '#ef4444', fontWeight: 600 }}>⚠️ {err}</p>}

      <div className="row" style={{ gap: 12, marginTop: 32 }}>
        <Pill active={activeTab === "summary"} onClick={() => setActiveTab("summary")}>Summary</Pill>
        <Pill active={activeTab === "allergies"} onClick={() => setActiveTab("allergies")}>Allergies</Pill>
        <Pill active={activeTab === "conditions"} onClick={() => setActiveTab("conditions")}>Conditions</Pill>
      </div>

      {activeTab === "summary" && (
        <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 16 }}>
          <Card style={{ padding: 24 }}>
            <h4 className="eyebrow">Known Allergies</h4>
            <p style={{ marginTop: 12 }}>{profile?.allergies?.join(", ") || "None recorded"}</p>
          </Card>
          <Card style={{ padding: 24 }}>
            <h4 className="eyebrow">Medical Conditions</h4>
            <p style={{ marginTop: 12 }}>{profile?.conditions?.join(", ") || "None recorded"}</p>
          </Card>
        </div>
      )}
    </div>
  );
}

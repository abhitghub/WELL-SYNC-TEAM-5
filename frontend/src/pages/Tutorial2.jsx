import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { Card } from "../components/ui/Card";
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";
import { ActionBar } from "../components/ui/ActionBar";

const initialFormState = {
    name: "",
    age: "",
    locality: "",
    allergies: "",
    adherence: "",
    drug1: "",
    dose1: "",
    days1: "",
    date1: "",
    verified1: true,
    drug2: "",
    dose2: "",
    days2: "",
    date2: "",
    verified2: false,
  };

export default function Tutorial2() {
  const { session } = useAuth();
  const [form, setForm] = useState(initialFormState);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [patientsBefore, setPatientsBefore] = useState([]);
  const [patientsAfter, setPatientsAfter] = useState([]);

  const fetchOptions = {
    headers: {
      'Authorization': `Bearer ${session?.access_token}`,
      'Content-Type': 'application/json'
    }
  };

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const fetchAllPatients = async () => {
    if (!session) return [];
    try {
      const res = await fetch("http://127.0.0.1:5008/api/tutorial2/patients", fetchOptions);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to fetch patients");
      return data.patients || [];
    } catch (e) {
      setErr(e.message);
      return [];
    }
  };

  const loadPatients = async () => {
    setLoading(true);
    const all = await fetchAllPatients();
    setPatientsBefore(all);
    setLoading(false);
  };

  useEffect(() => {
    if (session) loadPatients();
  }, [session]);

  const addPatient = async () => {
    setErr("");
    setMsg("");
    setLoading(true);
    try {
      const payload = {
        name: form.name.trim(),
        age: Number(form.age),
        locality: form.locality.trim(),
        allergies: form.allergies.split(",").map((s) => s.trim()).filter(Boolean),
        adherence: Number(form.adherence),
        antibioticLogs: [
          {
            drugName: form.drug1.trim(),
            dose: form.dose1.trim(),
            days: Number(form.days1),
            startDate: form.date1.trim(),
            verified: Boolean(form.verified1),
          },
          {
            drugName: form.drug2.trim(),
            dose: form.dose2.trim(),
            days: Number(form.days2),
            startDate: form.date2.trim(),
            verified: Boolean(form.verified2),
          },
        ],
      };

      const res = await fetch("http://127.0.0.1:5008/api/tutorial2/patient", {
        method: "POST",
        ...fetchOptions,
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to add patient");

      setMsg(`✅ Added patient: ${data.patient.name}`);
      await loadPatients();
      setForm(initialFormState);
    } catch (e) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  };

  const runOps = async () => {
    setErr("");
    setLoading(true);
    try {
      const res = await fetch("http://127.0.0.1:5008/api/tutorial2/run-ops", { 
        method: "POST",
        ...fetchOptions
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Operations failed");
      setResult(data);
      setMsg("✅ CRUD operations executed");
      await loadPatients();
    } catch (e) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  };

  const Table = ({ rows, columns }) => (
    <div style={{ overflowX: 'auto' }}>
      <table className="table" style={{ width: '100%', marginTop: 10 }}>
        <thead>
          <tr>{columns.map((c) => <th key={c}>{c.toUpperCase()}</th>)}</tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr><td colSpan={columns.length} style={{ opacity: 0.7, textAlign: 'center', padding: 20 }}>No records found</td></tr>
          ) : (
            rows.map((r, idx) => (
              <tr key={idx}>
                {columns.map((c) => <td key={c}>{String(r[c] ?? "")}</td>)}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="page-panel stack">
      <div className="page-header">
        <div>
          <span className="eyebrow">Data Management</span>
          <h1 className="page-title">Patient Logs</h1>
          <p className="text-muted">Register patient antibiotic usage and track health metrics.</p>
        </div>
      </div>

      <ActionBar>
        <Button variant="primary" onClick={addPatient} disabled={loading}>Add Entry</Button>
        <Button variant="ghost" onClick={loadPatients} disabled={loading}>Refresh List</Button>
        <Button variant="primary" onClick={runOps} disabled={loading}>Run Diagnostics</Button>
      </ActionBar>

      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 24 }}>
        <Card className="stack">
          <h2 style={{ margin: 0 }}>Quick Register</h2>
          <div className="grid" style={{ gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <Input label="Name" name="name" value={form.name} onChange={onChange} />
            <Input label="Age" name="age" type="number" value={form.age} onChange={onChange} />
            <Input label="Locality" name="locality" value={form.locality} onChange={onChange} />
            <Input label="Adherence %" name="adherence" type="number" value={form.adherence} onChange={onChange} />
          </div>
          <Input label="Allergies" name="allergies" value={form.allergies} onChange={onChange} />
        </Card>

        <Card className="stack">
          <h3 style={{ margin: 0 }}>Status Summary</h3>
          {msg && <p style={{ color: '#10b981', fontWeight: 600 }}>{msg}</p>}
          {err && <p style={{ color: '#ef4444', fontWeight: 600 }}>⚠️ {err}</p>}
          <div style={{ padding: 16, background: 'rgba(255,255,255,0.02)', borderRadius: 12 }}>
            <p className="text-muted" style={{ margin: 0 }}>Total Patients in Log: {patientsBefore.length}</p>
          </div>
        </Card>
      </div>

      <Card>
        <h3 style={{ marginBottom: 20 }}>Antibiotic Logs</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          <div className="stack" style={{ background: 'rgba(255,255,255,0.01)', padding: 16, borderRadius: 16 }}>
            <Input label="Drug 1" name="drug1" value={form.drug1} onChange={onChange} />
            <Input label="Dose" name="dose1" value={form.dose1} onChange={onChange} />
            <Input label="Days" name="days1" type="number" value={form.days1} onChange={onChange} />
          </div>
          <div className="stack" style={{ background: 'rgba(255,255,255,0.01)', padding: 16, borderRadius: 16 }}>
            <Input label="Drug 2" name="drug2" value={form.drug2} onChange={onChange} />
            <Input label="Dose" name="dose2" value={form.dose2} onChange={onChange} />
            <Input label="Days" name="days2" type="number" value={form.days2} onChange={onChange} />
          </div>
        </div>
      </Card>

      <Card className="stack">
        <h3>Verified Records</h3>
        <Table rows={patientsBefore} columns={["name", "age", "locality", "adherence"]} />
      </Card>
    </div>
  );
}

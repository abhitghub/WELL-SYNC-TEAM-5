import { useState } from "react";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";

export default function Exp6() {
  const [data, setData] = useState(null);
  const [err, setErr] = useState("");

  const runExp6 = async () => {
    setErr("");
    setData(null);
    try {
      const res = await fetch("http://127.0.0.1:5008/api/exp6/run");
      const d = await res.json();
      if (!res.ok) throw new Error(d.error || "Failed to run Exp6");
      setData(d);
    } catch (e) {
      setErr(e.message);
    }
  };

  return (
    <div className="page-panel stack">
      <div className="page-header">
        <div>
          <span className="eyebrow">Experience 6</span>
          <h1 className="page-title">Utility Run</h1>
          <p className="text-muted">Execute the HealthUtils backend module and review its outputs.</p>
        </div>
      </div>

      <Card className="stack">
        <div className="section-head">
          <p className="text-muted" style={{ margin: 0 }}>Press the button to run the demo backend operation.</p>
          <Button variant="primary" onClick={runExp6}>Run Exp-6</Button>
        </div>
      </Card>

      {err && <p className="err" style={{ marginTop: 12 }}>{err}</p>}

      {data && (
        <Card className="stack">
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            <span className="badge">? Adherence: <b>{data.adherence}%</b></span>
            <span className="badge">?? Current: <b>{data.currentTime}</b></span>
            <span className="badge">? Reminder: <b>{data.nextReminder}</b></span>
            <span className="badge">?? API Status: <b>{data.apiStatus}</b></span>
          </div>
          <div className="ok" style={{ marginTop: 12 }}>{data.message}</div>
        </Card>
      )}
    </div>
  );
}

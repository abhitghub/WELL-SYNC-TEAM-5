import { useReducer, useRef } from "react";
import { useAuth } from "../context/AuthContext";
import { Card } from "../components/ui/Card";
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";

function reducer(state, action) {
  switch (action.type) {
    case "SET_DRUG":
      return { ...state, drugName: action.value };
    case "ADD_LOG":
      return { ...state, logs: [action.log, ...state.logs], drugName: "" };
    default:
      return state;
  }
}

export default function Antibiotics() {
  const { user } = useAuth();
  const inputRef = useRef(null);
  const [state, dispatch] = useReducer(reducer, { drugName: "", logs: [] });

  if (!user) return <p style={{ textAlign: "center" }}>Please login first.</p>;

  const addLog = () => {
    const log = { drugName: state.drugName, time: new Date().toLocaleString() };
    dispatch({ type: "ADD_LOG", log });
    inputRef.current?.focus();
  };

  return (
    <div className="page-panel stack">
      <div className="page-header">
        <div>
          <span className="eyebrow">Antibiotic Tracker</span>
          <h1 className="page-title">Medication Logs</h1>
          <p className="text-muted">Track medications and generate a clean audit trail for every antibiotic entry.</p>
        </div>
      </div>

      <Card className="stack">
        <div style={{ display: "grid", gap: 16 }}>
          <Input
            label="Enter antibiotic name"
            placeholder="e.g. Amoxicillin"
            value={state.drugName}
            ref={inputRef}
            onChange={(e) => dispatch({ type: "SET_DRUG", value: e.target.value })}
          />
          <Button variant="primary" onClick={addLog} disabled={!state.drugName.trim()}>
            Add log
          </Button>
        </div>
      </Card>

      <Card className="stack">
        <div className="section-head">
          <h2 style={{ margin: 0 }}>Recent Logs</h2>
          <span className="badge">{state.logs.length} entries</span>
        </div>
        {state.logs.length === 0 ? (
          <p className="text-muted" style={{ margin: 0 }}>No logs yet — add an antibiotic entry to begin.</p>
        ) : (
          <div className="stack">
            {state.logs.map((log, idx) => (
              <div key={idx} style={{ padding: 16, borderRadius: 24, background: "#f8fbff" }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                  <strong>{log.drugName}</strong>
                  <span className="text-muted" style={{ fontSize: 14 }}>{log.time}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}

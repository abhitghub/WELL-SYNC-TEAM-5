import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";

const defaultAppointments = [
  { time: "09:30 AM", title: "Follow-up with Dr. Mehta", location: "City Care Clinic", status: "Confirmed" },
  { time: "12:00 PM", title: "Lab report review", location: "WellSync Diagnostics", status: "Confirmed" },
  { time: "04:00 PM", title: "Medication counseling", location: "Health Hub", status: "Confirmed" },
];

export default function Appointments() {
  const { user } = useAuth();
  const [appointmentsState, setAppointmentsState] = useState(defaultAppointments);
  const [showForm, setShowForm] = useState(false);
  const [newBooking, setNewBooking] = useState({ time: "", title: "", location: "", notes: "", status: "Pending" });
  const [confirm, setConfirm] = useState("");

  if (!user) return <p style={{ textAlign: "center" }}>Please login first.</p>;

  const handleBookingChange = (e) => {
    const { name, value } = e.target;
    setNewBooking((prev) => ({ ...prev, [name]: value }));
  };

  const saveBooking = (e) => {
    e.preventDefault();
    if (!newBooking.time || !newBooking.title || !newBooking.location) {
      setConfirm("Please fill in time, title, and location.");
      return;
    }
    setAppointmentsState([newBooking, ...appointmentsState]);
    setConfirm(`✅ Appointment booked for ${newBooking.time}`);
    setNewBooking({ time: "", title: "", location: "", notes: "", status: "Pending" });
    setShowForm(false);
  };

  return (
    <div className="page-panel">
      <div className="page-header">
        <div>
          <p className="eyebrow">Appointments</p>
          <h1 className="page-title">Upcoming Visits</h1>
          <p className="text-muted">Keep track of your schedule and stay prepared for every consultation.</p>
        </div>
        <Button variant="ghost" onClick={() => { setShowForm((prev) => !prev); setConfirm(""); }}>
          {showForm ? "Close form" : "Book New"}
        </Button>
      </div>

      {showForm && (
        <Card className="stack" style={{ padding: 24 }}>
          <div className="section-head" style={{ marginBottom: 16 }}>
            <div>
              <h2 style={{ margin: 0 }}>Book Appointment</h2>
              <p className="text-muted">Fill in the details and confirm your appointment slot.</p>
            </div>
          </div>

          <form onSubmit={saveBooking} className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
            <div className="field">
              <label className="label">Time</label>
              <Input name="time" value={newBooking.time} onChange={handleBookingChange} placeholder="e.g. 10:00 AM" />
            </div>
            <div className="field">
              <label className="label">Doctor / Purpose</label>
              <Input name="title" value={newBooking.title} onChange={handleBookingChange} placeholder="e.g. Dr. Sharma" />
            </div>
            <div className="field" style={{ gridColumn: "1 / -1" }}>
              <label className="label">Location</label>
              <Input name="location" value={newBooking.location} onChange={handleBookingChange} placeholder="e.g. Health Hub" />
            </div>
            <div className="field" style={{ gridColumn: "1 / -1" }}>
              <label className="label">Notes</label>
              <Input name="notes" value={newBooking.notes} onChange={handleBookingChange} placeholder="e.g. Follow-up discussion" />
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, gridColumn: "1 / -1" }}>
              <Button variant="ghost" type="button" onClick={() => setShowForm(false)}>Cancel</Button>
              <Button variant="primary" type="submit">Confirm Booking</Button>
            </div>
          </form>
          {confirm && <div className="ok" style={{ marginTop: 12 }}>{confirm}</div>}
        </Card>
      )}

      <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
        {appointmentsState.map((appointment, index) => (
          <Card key={index} style={{ padding: 24 }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center" }}>
              <div>
                <p className="eyebrow" style={{ marginBottom: 10 }}>{appointment.time}</p>
                <h3 style={{ margin: 0 }}>{appointment.title}</h3>
              </div>
              <div style={{ minWidth: 72, textAlign: "right" }}>
                <span className="badge">{appointment.status || "Pending"}</span>
              </div>
            </div>
            <p className="text-muted" style={{ marginTop: 14 }}>{appointment.location}</p>
            {appointment.notes && <p className="text-muted" style={{ marginTop: 10 }}><strong>Notes:</strong> {appointment.notes}</p>}
          </Card>
        ))}
      </div>
    </div>
  );
}

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Card } from "../components/ui/Card";
import { Input } from "../components/ui/Input";
import { Pill } from "../components/ui/Pill";
import { Button } from "../components/ui/Button";

export default function Hospitals() {
  const navigate = useNavigate();
  const { user, session } = useAuth();
  const [hospitals, setHospitals] = useState([]);
  const [query, setQuery] = useState("");
  const [address, setAddress] = useState("");
  const [mapQuery, setMapQuery] = useState("hospitals near me");
  const [filter, setFilter] = useState("all");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingLocation, setLoadingLocation] = useState(false);

  const fetchHospitals = async (coords) => {
    if (!session) return;
    try {
      setLoading(true);
      setErr("");
      const url = coords
        ? `http://127.0.0.1:5008/api/hospitals?lat=${coords.lat}&lng=${coords.lng}`
        : "http://127.0.0.1:5008/api/hospitals";
      
      const res = await fetch(url, {
        headers: { 'Authorization': `Bearer ${session.access_token}` }
      });
      
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to load hospitals");
      setHospitals(data.hospitals || []);
    } catch (error) {
      setErr(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!session) return;
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setMapQuery(`hospitals near ${latitude},${longitude}`);
          fetchHospitals({ lat: latitude, lng: longitude });
        },
        () => {
          fetchHospitals();
        }
      );
    } else {
      fetchHospitals();
    }
  }, [session]);

  const filtered = hospitals
    .filter((hospital) =>
      hospital.name.toLowerCase().includes(query.toLowerCase()) ||
      (hospital.locality || "").toLowerCase().includes(query.toLowerCase())
    )
    .filter((hospital) => {
      if (filter === "all") return true;
      if (filter === "emergency") return hospital.emergency;
      if (filter === "nearby") return (hospital.distanceKm || 0) <= 10;
      return true;
    });

  const detectAddress = () => {
    setLoadingLocation(true);
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by this browser.");
      setLoadingLocation(false);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        setMapQuery(`hospitals near ${latitude},${longitude}`);
        await fetchHospitals({ lat: latitude, lng: longitude });
        setLoadingLocation(false);
      },
      (error) => {
        alert(error.message);
        setLoadingLocation(false);
      }
    );
  };

  if (!user) return <p style={{ textAlign: "center", padding: 50 }}>Please login to view hospital directory.</p>;

  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`;

  return (
    <div className="page-panel">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <span className="eyebrow">Medical Network</span>
          <h1 className="page-title">Find Hospitals</h1>
          <p className="text-muted">Locate medical facilities and check emergency availability.</p>
        </div>
        <Button variant="primary" onClick={() => navigate('/dashboard')} style={{ marginTop: 12 }}>Go to Dashboard</Button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 32 }}>
        <Card className="stack">
          <Input 
            label="Location Search" 
            placeholder="Enter city or address" 
            value={address} 
            onChange={(e) => setAddress(e.target.value)} 
          />
          <div style={{ display: 'flex', gap: 12 }}>
            <Button variant="primary" onClick={() => setMapQuery(`hospitals near ${address}`)}>Update Map</Button>
            <Button variant="ghost" onClick={detectAddress} disabled={loadingLocation}>
              {loadingLocation ? "Locating..." : "Use My Location"}
            </Button>
          </div>
        </Card>

        <Card style={{ padding: 0, overflow: 'hidden', minHeight: 200 }}>
          <iframe title="Map" src={mapSrc} width="100%" height="100%" style={{ border: 0 }} />
        </Card>
      </div>

      <div className="row" style={{ gap: 12, marginBottom: 24 }}>
        <Pill active={filter === "all"} onClick={() => setFilter("all")}>All</Pill>
        <Pill active={filter === "emergency"} onClick={() => setFilter("emergency")}>Emergency 24/7</Pill>
        <Pill active={filter === "nearby"} onClick={() => setFilter("nearby")}>Nearby (&lt;10km)</Pill>
        <div style={{ flex: 1 }} />
        <input 
          placeholder="Filter by name..." 
          value={query} 
          onChange={(e) => setQuery(e.target.value)} 
          style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '8px 16px', borderRadius: 12 }}
        />
      </div>

      {err && <p style={{ color: '#ef4444' }}>⚠️ {err}</p>}

      <div className="hospital-list">
        {loading ? (
          <p>Syncing hospital database...</p>
        ) : filtered.map((hospital) => (
          <Card key={hospital.id || hospital._id} className="hospital-card">
            <div className="section-head">
              <div>
                <h3 style={{ margin: 0 }}>{hospital.name}</h3>
                <p className="text-muted" style={{ marginTop: 4 }}>{hospital.locality}</p>
              </div>
              <span className="badge">{hospital.emergency ? "🚨 ER" : "Clinic"}</span>
            </div>
            <div className="hospital-meta" style={{ marginTop: 16 }}>
              <span>📍 {hospital.distanceKm || 0} km away</span>
              <Button variant="ghost" onClick={() => setMapQuery(`hospital ${hospital.name} ${hospital.locality}`)}>View Details</Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

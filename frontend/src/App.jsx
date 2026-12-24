import { useCallback, useEffect, useState } from "react";
import { CalendarDays, RefreshCw } from "lucide-react";
import Navbar from "./components/Navbar.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Events from "./pages/Events.jsx";
import Registrations from "./pages/Registrations.jsx";
import { addEvent, getEvents, removeEvent } from "./services/event.service.js";
import { addRegistration, getRegistrations } from "./services/registration.service.js";

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [deletingId, setDeletingId] = useState("");

  const refresh = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [eventData, registrationData] = await Promise.all([getEvents(), getRegistrations()]);
      setEvents(eventData);
      setRegistrations(registrationData);
    } catch (err) {
      setError(err.message);
    } finally { setLoading(false); }
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  const runAction = async (action, successMessage) => {
    setError(""); setNotice("");
    try {
      await action();
      setNotice(successMessage);
      await refresh();
    } catch (err) { setError(err.message); }
  };

  const handleAdd = data => runAction(() => addEvent(data), "Event added successfully.");
  const handleDelete = async id => {
    if (!window.confirm("Delete this event? Its registrations will also be deleted.")) return;
    setDeletingId(id);
    await runAction(() => removeEvent(id), "Event deleted successfully.");
    setDeletingId("");
  };
  const handleRegister = data => runAction(() => addRegistration(data), "Student registered successfully.");

  const titles = { dashboard: "Dashboard", events: "Manage Events", register: "Student Registration", registrations: "View Registrations" };

  return (
    <div className="app-shell">
      <Navbar page={page} setPage={setPage}/>
      <main className="main-area">
        <header className="topbar"><div className="mobile-brand"><CalendarDays size={20}/> CampusConnect</div><span className="breadcrumb">Workspace <span>/</span> {titles[page]}</span><button className="refresh-btn" onClick={refresh} title="Refresh data"><RefreshCw size={17}/></button></header>
        <div className="content">
          {error && <div className="alert error">{error}<button onClick={() => setError("")}>×</button></div>}
          {notice && <div className="alert success">{notice}<button onClick={() => setNotice("")}>×</button></div>}
          {loading ? <div className="loading">Loading campus data...</div> : <>
            {page === "dashboard" && <Dashboard events={events} registrations={registrations} setPage={setPage}/>}
            {page === "events" && <Events events={events} onAdd={handleAdd} onDelete={handleDelete} deletingId={deletingId}/>}
            {page === "register" && <Registrations events={events} registrations={registrations} onRegister={handleRegister} showForm/>}
            {page === "registrations" && <Registrations events={events} registrations={registrations} onRegister={handleRegister}/>}
          </>}
          <footer className="footer">© {new Date().getFullYear()} CampusConnect <span>Developed by Apoorva Saxena · Roll No: YOUR_ROLL_NUMBER</span></footer>
        </div>
      </main>
    </div>
  );
}

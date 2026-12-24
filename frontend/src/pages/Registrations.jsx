import { useState } from "react";
import { Search, Users } from "lucide-react";
import RegistrationForm from "../components/RegistrationForm.jsx";

export default function Registrations({ events, registrations, onRegister, showForm = false }) {
  const [search, setSearch] = useState("");
  const filtered = registrations.filter(r => `${r.studentName} ${r.rollNumber} ${r.eventId?.title || ""}`.toLowerCase().includes(search.toLowerCase()));
  return <>
    {showForm ? <><div className="welcome-row"><div><span className="eyebrow">JOIN AN ACTIVITY</span><h1>Student Registration</h1><p>Register for an event happening on campus.</p></div></div><RegistrationForm events={events} onRegister={onRegister}/></> :
    <><div className="welcome-row"><div><span className="eyebrow">STUDENT DIRECTORY</span><h1>View Registrations</h1><p>All student registrations and their selected events.</p></div><span className="count-chip">{registrations.length} registrations</span></div>
    <section className="panel"><div className="panel-heading"><div><span className="eyebrow">REGISTRATION RECORDS</span><h2>Registered students</h2></div><div className="search-box"><Search size={17}/><input placeholder="Search student or event..." value={search} onChange={e => setSearch(e.target.value)} /></div></div>
      {filtered.length ? <div className="table-wrap"><table><thead><tr><th>Student</th><th>Roll number</th><th>Email</th><th>Department</th><th>Selected event</th><th>Event date</th></tr></thead><tbody>{filtered.map(r => <tr key={r._id}><td className="table-primary">{r.studentName}</td><td>{r.rollNumber}</td><td>{r.email}</td><td>{r.department}</td><td>{r.eventId?.title || "Event deleted"}</td><td>{r.eventId?.eventDate ? new Date(r.eventId.eventDate).toLocaleDateString() : "—"}</td></tr>)}</tbody></table></div> : <div className="empty-state"><Users size={28}/><p>No registrations found.</p></div>}
    </section></>}
  </>;
}

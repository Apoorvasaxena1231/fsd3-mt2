import { CalendarDays, Users, CalendarCheck, TrendingUp } from "lucide-react";

export default function Dashboard({ events, registrations, setPage }) {
  const upcoming = events.filter(e => new Date(e.eventDate) >= new Date()).slice(0, 4);
  return (
    <>
      <div className="welcome-row"><div><span className="eyebrow">OVERVIEW</span><h1>Dashboard</h1><p>Here's what's happening across your campus.</p></div><button className="btn btn-primary" onClick={() => setPage("events")}>＋ Create event</button></div>
      <div className="stats-grid">
        <div className="stat-card"><span className="stat-icon blue"><CalendarDays /></span><div><p>Total events</p><strong>{events.length}</strong><small>Events in the system</small></div></div>
        <div className="stat-card"><span className="stat-icon violet"><Users /></span><div><p>Total registrations</p><strong>{registrations.length}</strong><small>Student sign-ups</small></div></div>
        <div className="stat-card"><span className="stat-icon green"><CalendarCheck /></span><div><p>Upcoming events</p><strong>{upcoming.length}</strong><small>Next events shown below</small></div></div>
        <div className="stat-card"><span className="stat-icon amber"><TrendingUp /></span><div><p>Average sign-ups</p><strong>{events.length ? (registrations.length / events.length).toFixed(1) : "0"}</strong><small>Registrations per event</small></div></div>
      </div>
      <section className="panel"><div className="panel-heading"><div><span className="eyebrow">YOUR CALENDAR</span><h2>Upcoming events</h2></div><button className="text-btn" onClick={() => setPage("events")}>View all events →</button></div>
        {upcoming.length ? <div className="table-wrap"><table><thead><tr><th>Event</th><th>Category</th><th>Date</th><th>Venue</th></tr></thead><tbody>{upcoming.map(e => <tr key={e._id}><td className="table-primary">{e.title}</td><td><span className="category-pill">{e.category}</span></td><td>{new Date(e.eventDate).toLocaleDateString()}</td><td>{e.venue}</td></tr>)}</tbody></table></div> : <p className="hint">No upcoming events yet. Add an event to get started.</p>}
      </section>
    </>
  );
}

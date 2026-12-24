import { useState } from "react";
import { Search } from "lucide-react";
import EventForm from "../components/EventForm.jsx";
import EventList from "../components/EventList.jsx";

export default function Events({ events, onAdd, onDelete, deletingId }) {
  const [search, setSearch] = useState("");
  const filtered = events.filter(e => e.title.toLowerCase().includes(search.toLowerCase()));
  return <>
    <div className="welcome-row"><div><span className="eyebrow">CAMPUS CALENDAR</span><h1>Manage Events</h1><p>Create and manage all campus activities.</p></div><span className="count-chip">{events.length} total events</span></div>
    <EventForm onAdd={onAdd} />
    <section className="section-block"><div className="panel-heading"><div><span className="eyebrow">EVENT DIRECTORY</span><h2>Available events</h2></div><div className="search-box"><Search size={17}/><input placeholder="Search by title..." value={search} onChange={e => setSearch(e.target.value)} /></div></div><EventList events={filtered} onDelete={onDelete} deletingId={deletingId}/></section>
  </>;
}

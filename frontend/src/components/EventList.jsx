import { CalendarDays, MapPin, Trash2, Users } from "lucide-react";

export default function EventList({ events, onDelete, deletingId }) {
  if (!events.length) return <div className="empty panel"><CalendarDays size={30} /><h3>No events found</h3><p>Create your first campus event using the form.</p></div>;
  return (
    <div className="event-grid">
      {events.map(event => (
        <article className="event-card" key={event._id}>
          <div className="event-card-top"><span className="category-pill">{event.category}</span><button className="icon-btn danger" title="Delete event" onClick={() => onDelete(event._id)} disabled={deletingId === event._id}><Trash2 size={17} /></button></div>
          <h3>{event.title}</h3><p className="event-description">{event.description}</p>
          <div className="event-meta"><span><CalendarDays size={15} />{new Date(event.eventDate).toLocaleString()}</span><span><MapPin size={15} />{event.venue}</span><span><Users size={15} />Up to {event.maxParticipants} participants</span></div>
        </article>
      ))}
    </div>
  );
}

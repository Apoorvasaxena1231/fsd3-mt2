import { useState } from "react";
import { Plus } from "lucide-react";

const initial = { title: "", description: "", category: "Workshop", venue: "", eventDate: "", maxParticipants: 50 };

export default function EventForm({ onAdd }) {
  const [form, setForm] = useState(initial);
  const [busy, setBusy] = useState(false);
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async e => {
    e.preventDefault();
    setBusy(true);
    try {
      await onAdd({ ...form, maxParticipants: Number(form.maxParticipants), eventDate: new Date(form.eventDate).toISOString() });
      setForm(initial);
    } finally { setBusy(false); }
  };

  return (
    <form className="panel form-grid" onSubmit={submit}>
      <div className="panel-heading full"><div><span className="eyebrow">CREATE EVENT</span><h2>Add a new event</h2></div></div>
      <label>Event title<input name="title" value={form.title} onChange={change} placeholder="e.g. Annual Hackathon" required /></label>
      <label>Category<select name="category" value={form.category} onChange={change}><option>Workshop</option><option>Seminar</option><option>Hackathon</option><option>Competition</option></select></label>
      <label className="full">Description<textarea name="description" value={form.description} onChange={change} placeholder="Tell students what this event is about..." rows="3" required /></label>
      <label>Venue<input name="venue" value={form.venue} onChange={change} placeholder="e.g. Seminar Hall" required /></label>
      <label>Event date and time<input type="datetime-local" name="eventDate" value={form.eventDate} onChange={change} required /></label>
      <label>Maximum participants<input type="number" name="maxParticipants" min="1" value={form.maxParticipants} onChange={change} required /></label>
      <div className="form-action"><button className="btn btn-primary" disabled={busy}><Plus size={17} /> {busy ? "Adding..." : "Add Event"}</button></div>
    </form>
  );
}

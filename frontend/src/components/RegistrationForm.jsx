import { useState } from "react";
import { UserPlus } from "lucide-react";

const initial = { studentName: "", rollNumber: "", email: "", department: "CSE", eventId: "" };

export default function RegistrationForm({ events, onRegister }) {
  const [form, setForm] = useState(initial);
  const [busy, setBusy] = useState(false);
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async e => {
    e.preventDefault();
    setBusy(true);
    try {
      await onRegister(form);
      setForm(initial);
    } finally { setBusy(false); }
  };

  return (
    <form className="panel form-grid registration-form" onSubmit={submit}>
      <div className="panel-heading full"><div><span className="eyebrow">STUDENT DETAILS</span><h2>Registration form</h2><p>Enter student information and choose an event.</p></div></div>
      <label>Student name<input name="studentName" value={form.studentName} onChange={change} placeholder="Full name" required /></label>
      <label>Roll number<input name="rollNumber" value={form.rollNumber} onChange={change} placeholder="e.g. 24CSE001" required /></label>
      <label>Email address<input type="email" name="email" value={form.email} onChange={change} placeholder="student@college.edu" required /></label>
      <label>Department<select name="department" value={form.department} onChange={change}><option>CSE</option><option>IT</option><option>ECE</option><option>ME</option><option>CE</option><option>Other</option></select></label>
      <label className="full">Select event<select name="eventId" value={form.eventId} onChange={change} required><option value="">Choose an available event</option>{events.map(event => <option key={event._id} value={event._id}>{event.title} — {event.category}</option>)}</select></label>
      <div className="form-action"><button className="btn btn-primary" disabled={busy || !events.length}><UserPlus size={17} /> {busy ? "Registering..." : "Register Student"}</button></div>
      {!events.length && <p className="hint full">Add an event before registering students.</p>}
    </form>
  );
}

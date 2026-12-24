import { CalendarDays, LayoutDashboard, ClipboardList, Users } from "lucide-react";

const links = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "events", label: "Manage Events", icon: CalendarDays },
  { id: "register", label: "Student Registration", icon: ClipboardList },
  { id: "registrations", label: "View Registrations", icon: Users }
];

export default function Navbar({ page, setPage }) {
  return (
    <aside className="sidebar">
      <div className="brand"><span className="brand-icon"><CalendarDays size={22} /></span><div><strong>CampusConnect</strong><small>EVENT MANAGEMENT</small></div></div>
      <p className="nav-label">WORKSPACE</p>
      <nav>
        {links.map(({ id, label, icon: Icon }) => (
          <button key={id} className={`nav-link ${page === id ? "active" : ""}`} onClick={() => setPage(id)}>
            <Icon size={18} /> <span>{label}</span>
          </button>
        ))}
      </nav>
      <div className="sidebar-bottom"><span className="status-dot" /> System ready</div>
    </aside>
  );
}

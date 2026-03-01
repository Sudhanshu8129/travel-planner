import {
  Home,
  Search,
  BookOpen,
  Heart,
  Building,
} from "lucide-react";

type Props = {
  page: string;
  setPage: (page: string) => void;
};

export default function Sidebar({ page, setPage }: Props) {
  const menu = [
    { key: "home", label: "Dashboard", icon: <Home size={18} /> },
    { key: "search", label: "Search Hotels", icon: <Search size={18} /> },
    { key: "bookings", label: "My Bookings", icon: <BookOpen size={18} /> },
    { key: "saved", label: "Saved Hotels", icon: <Heart size={18} /> },
  ];

  return (
    <aside className="sidebar-box">
      {/* BRAND */}
      <div className="brand">
        <div className="brand-icon">
          <Building size={20} />
        </div>
        <h2>Smart Stay</h2>
      </div>

      {/* MENU */}
      <nav className="menu">
        {menu.map((item) => (
          <button
            key={item.key}
            className={`menu-item ${page === item.key ? "active" : ""}`}
            onClick={() => setPage(item.key)}
          >
            <span className="icon">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* USER */}
      <div className="sidebar-footer">
        <div className="avatar">GU</div>
        <div>
          <strong>Guest User</strong>
          <p>Free Plan</p>
        </div>
      </div>
    </aside>
  );
}
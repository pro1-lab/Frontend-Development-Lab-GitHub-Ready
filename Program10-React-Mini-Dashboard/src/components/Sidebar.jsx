const links = ["Dashboard", "Students", "Courses", "Faculty", "Reports"];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <p className="sidebar-title">WORKSPACE</p>
      <nav>
        {links.map((link, index) => (
          <a className={index === 0 ? "active" : ""} href="#" key={link}>
            <span className="nav-dot">{["▦", "♙", "▤", "♧", "▥"][index]}</span>{link}
          </a>
        ))}
      </nav>
      <div className="sidebar-bottom">Frontend Lab Practical</div>
    </aside>
  );
}

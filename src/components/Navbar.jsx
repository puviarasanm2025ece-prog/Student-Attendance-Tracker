export default function Navbar({ appName, user, onMenu }) {
  return (
    <header className="navbar">
      <button type="button" className="icon-btn menu-btn" aria-label="Open menu" onClick={onMenu}>Menu</button>
      <span className="brand">{appName}</span>
      <button type="button" className="icon-btn">Notifications</button>
      <div className="avatar" title={user.name} aria-label={user.name}>{user.name[0]}</div>
    </header>
  );
}

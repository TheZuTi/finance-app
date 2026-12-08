import { NavLink } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <div className="logo">💰 MoneyNote</div>
        <nav className="nav">
          <NavLink to="/" end>Головна</NavLink>
          <NavLink to="/transactions">Операції</NavLink>
          <NavLink to="/add">Додати</NavLink>
          <NavLink to="/stats">Статистика</NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Header;

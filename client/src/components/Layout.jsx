import { Link } from 'react-router-dom';

function Header() {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/';
  };

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="logo">She Can Foundation</Link>
        <nav className="nav-links">
          <Link to="/">Home</Link>
          {!token ? (
            <>
              <Link to="/login">Login</Link>
              <Link to="/signup">Signup</Link>
            </>
          ) : (
            <>
              <Link to="/admin">Dashboard</Link>
              <span className="nav-user">{user.name}</span>
              <button onClick={handleLogout} className="btn-logout-sm">Logout</button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <p>&copy; {new Date().getFullYear()} She Can Foundation. All rights reserved.</p>
    </footer>
  );
}

function Layout({ children }) {
  return (
    <div className="site-wrapper">
      <Header />
      <main className="site-main">{children}</main>
      <Footer />
    </div>
  );
}

export default Layout;

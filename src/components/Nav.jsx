import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { Menu, Close } from './Icons';

const Nav = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [userName, setUserName] = useState(localStorage.getItem('fullName'));
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // refresh the signed-in name whenever the page changes (after sign in / out)
  useEffect(() => {
    setUserName(localStorage.getItem('fullName'));
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const signOut = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('fullName');
    setUserName(null);
    navigate('/');
  };

  const firstName = userName ? userName.trim().split(' ')[0] : '';

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="container nav__inner">
        <Link to="/" className="nav__logo">LiveNature</Link>

        <button className="nav__toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <Close /> : <Menu />}
        </button>

        <div className={`nav__links ${open ? 'is-open' : ''}`}>
          <nav className="nav__menu">
            <NavLink to="/" end>Home</NavLink>
            <Link to={{ pathname: '/', hash: '#collections' }}>Products</Link>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </nav>

          <div className="nav__auth">
            {userName ? (
              <>
                <span className="nav__user">
                  <span className="nav__avatar">{firstName.charAt(0).toUpperCase()}</span>
                  {firstName}
                </span>
                <button className="nav__cta nav__cta--ghost" onClick={signOut}>Sign out</button>
              </>
            ) : (
              <>
                <Link to="/signin" className="nav__signin">Sign in</Link>
                <Link to="/signup" className="nav__cta">Get started</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Nav;

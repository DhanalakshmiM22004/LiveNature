import { Link } from 'react-router-dom';
import { Leaf } from './Icons';

const AuthLayout = ({ image, title, text, children }) => (
  <main className="auth">
    <aside className="auth__side" style={{ backgroundImage: `linear-gradient(180deg, rgba(20,48,32,.25), rgba(20,48,32,.85)), url(${image})` }}>
      <Link to="/" className="auth__logo">LiveNature</Link>
      <div>
        <span className="auth__leaf"><Leaf /></span>
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
    </aside>
    <section className="auth__main">
      <Link to="/" className="auth__back">← Back to home</Link>
      {children}
    </section>
  </main>
);

export default AuthLayout;

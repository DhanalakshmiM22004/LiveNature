import { Link } from 'react-router-dom';
import { CATEGORIES } from '../data/plants';
import { SITE } from '../data/site';
import { Mail, Instagram, Pinterest, Pin, Phone, Clock, Truck, Store, Arrow } from './Icons';

const PERKS = [
  { icon: Truck, title: 'Home delivery', text: 'Tell us the plants you want and we arrange delivery.' },
  { icon: Store, title: 'Visit our store', text: 'See the plants in person before you decide.' },
  { icon: Mail, title: 'Ask us anything', text: 'Questions about a plant? Send us a message.' },
];

const Footer = () => {
  const { store } = SITE;
  const hasStore = store.address || store.phone || store.hours;
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__strip">
          {PERKS.map(({ icon: Icon, title, text }) => (
            <div key={title}>
              <span><Icon /></span>
              <p><strong>{title}</strong>{text}</p>
            </div>
          ))}
        </div>

        <div className="footer__grid">
          <section className="footer__about">
            <div className="footer__logo">LiveNature</div>
            <p>
              We are passionate about plants and dedicated to bringing greenery into your life.
              See our plants, talk with us, and get them delivered or visit our store.
            </p>
            <div className="footer__social">
              <a href={`mailto:${SITE.email}`} aria-label="Email"><Mail /></a>
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram /></a>
              <a href={SITE.pinterest} target="_blank" rel="noopener noreferrer" aria-label="Pinterest"><Pinterest /></a>
            </div>
          </section>

          <nav className="footer__links" aria-label="Explore">
            <h3>Explore</h3>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About us</Link></li>
              <li><Link to="/favorites">My favourites</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/signin">Sign in</Link></li>
              <li><Link to="/signup">Create account</Link></li>
            </ul>
          </nav>

          <nav className="footer__links" aria-label="Collections">
            <h3>Collections</h3>
            <ul>
              {Object.values(CATEGORIES).map((c) => (
                <li key={c.path}><Link to={c.path}>{c.title}</Link></li>
              ))}
              <li><Link to={{ pathname: '/', hash: '#products' }}>New plants</Link></li>
            </ul>
          </nav>

          <section className="footer__contact">
            <h3>Visit &amp; contact</h3>
            <ul>
              <li><Mail width={16} height={16} /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
              {store.phone && <li><Phone width={16} height={16} /><a href={`tel:${store.phone.replace(/\s/g, '')}`}>{store.phone}</a></li>}
              {store.address && <li><Pin width={16} height={16} />{store.address}</li>}
              {store.hours && <li><Clock width={16} height={16} />{store.hours}</li>}
              {!hasStore && <li><Pin width={16} height={16} />Send us a message for our store location and opening hours.</li>}
            </ul>
            <Link to="/contact" className="btn btn-primary btn-sm">Contact us <Arrow width={16} height={16} /></Link>
          </section>
        </div>
      </div>
      <div className="footer__bottom">
        <div className="container">&copy; {new Date().getFullYear()} LiveNature. All rights reserved.</div>
      </div>
    </footer>
  );
};

export default Footer;

import { Link } from 'react-router-dom';
import PageBand from './PageBand';
import Steps from './Steps';
import useReveal from './useReveal';
import { CATEGORIES } from '../data/plants';
import { SITE } from '../data/site';
import { Arrow, Pin, Phone, Clock } from './Icons';

const TOTAL = Object.values(CATEGORIES).reduce(
  (n, c) => n + c.sections.reduce((m, s) => m + s.plants.length, 0),
  0
);

const About = () => {
  useReveal();
  const { store } = SITE;
  const hasStore = store.address || store.phone || store.hours;

  return (
    <main className="page">
      <PageBand
        crumb="About"
        title="About LiveNature"
        text="Live with Nature offers a diverse selection of indoor and outdoor plants, along with expert gardening tips. Join our community to bring nature closer to your home."
        pics={['/img/1736779597207.webp', '/img/1736779597196.jpg', '/img/1735484977588.jpg']}
      />

      {/* WHO WE ARE */}
      <section className="section">
        <div className="container about">
          <div className="about__text reveal">
            <span className="eyebrow">Who we are</span>
            <h2>Bringing nature closer to your home</h2>
            <p>
              We are passionate about plants and dedicated to bringing greenery into your life.
              LiveNature is a place to discover indoor and outdoor plants that make a home feel
              fresh, calm and alive.
            </p>
            <p>
              Our plants are grouped into three collections: pet friendly plants, low-light plants
              and air purifying plants, so it is easy to find a plant that fits your space.
            </p>
            <p>
              We believe you should know a plant before you bring it home. That is why every plant
              has its own details page with photos, and why you can talk with us, ask your questions,
              and even visit our store to see the plants in person.
            </p>
            <div className="about__actions">
              <Link to="/contact" className="btn btn-primary">Contact us <Arrow width={18} height={18} /></Link>
              <Link to={{ pathname: '/', hash: '#collections' }} className="btn btn-outline">Explore plants</Link>
            </div>
          </div>

          <div className="about__pics reveal">
            <img className="about__pic about__pic--1" src="/img/1735483820904.jpg" alt="Sculpted planters with succulents" loading="lazy" />
            <img className="about__pic about__pic--2" src="/img/1736095547086.jpg" alt="Green plants for modern living" loading="lazy" />
          </div>
        </div>
      </section>

      {/* NUMBERS */}
      <section className="section section--tint section--slim">
        <div className="container facts">
          <div className="fact reveal"><strong>{TOTAL}+</strong><span>Plants to explore</span></div>
          <div className="fact reveal" style={{ '--d': '80ms' }}><strong>3</strong><span>Curated collections</span></div>
          <div className="fact reveal" style={{ '--d': '160ms' }}><strong>2 ways</strong><span>Delivery or store visit</span></div>
        </div>
      </section>

      {/* COLLECTIONS */}
      <section className="section">
        <div className="container">
          <header className="section__head reveal">
            <span className="eyebrow">What we offer</span>
            <h2>Our plant collections</h2>
            <p>Let the beauty of greenery weave through your decor, bringing freshness and harmony to your everyday environment.</p>
          </header>
          <div className="cats">
            {Object.values(CATEGORIES).map((c, i) => (
              <Link key={c.path} to={c.path} className="cat reveal" style={{ '--d': `${i * 100}ms` }}>
                <img src={c.cover} alt="" loading="lazy" />
                <div className="cat__body">
                  <span className="cat__tag">{c.tagline}</span>
                  <h3>{c.title}</h3>
                  <span className="cat__more">View collection <Arrow width={16} height={16} /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* HOW WE WORK */}
      <section className="section section--tint">
        <div className="container">
          <header className="section__head reveal">
            <span className="eyebrow">How we work</span>
            <h2>From browsing to your home</h2>
            <p>See the plant, talk with us, then choose delivery or come and see it at our store.</p>
          </header>
          <Steps />
        </div>
      </section>

      {/* VISIT */}
      <section className="section">
        <div className="container">
          <div className="cta reveal">
            <h2>Come and see the plants</h2>
            <p>Not sure about a plant? Visit our store and see it in person, or send us a message and we will help you choose.</p>
            {hasStore && (
              <ul className="cta__info">
                {store.address && <li><Pin width={18} height={18} />{store.address}</li>}
                {store.phone && <li><Phone width={18} height={18} />{store.phone}</li>}
                {store.hours && <li><Clock width={18} height={18} />{store.hours}</li>}
              </ul>
            )}
            <Link to={{ pathname: '/contact', hash: '#store' }} className="btn btn-primary">Visit our store <Arrow width={18} height={18} /></Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;

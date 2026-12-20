import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PlantCard from './PlantCard';
import useReveal from './useReveal';
import Steps from './Steps';
import { Arrow, Leaf } from './Icons';
import { NEW_PLANTS, TRENDING_PLANTS, CATEGORIES } from '../data/plants';

const SLIDES = [
  { src: '/img/1735483820904.jpg', alt: 'Sculpted planters with succulents' },
  { src: '/img/1736095547101.jpg', alt: 'Indoor plants in a bright room' },
  { src: '/img/1736095547086.jpg', alt: 'Green plants for modern living' },
];

const Home = () => {
  const [slide, setSlide] = useState(0);
  useReveal();

  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % SLIDES.length), 4500);
    return () => clearInterval(t);
  }, []);

  return (
    <main>
      {/* HERO */}
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__text">
            <span className="eyebrow">Indoor &amp; outdoor plants</span>
            <h1>Modern living,<br /><em>green vibes.</em></h1>
            <p>
              Live with Nature offers a diverse selection of indoor and outdoor plants, along with
              expert gardening tips. Join our community to bring nature closer to your home.
            </p>
            <div className="hero__actions">
              <Link to={{ pathname: '/', hash: '#collections' }} className="btn btn-primary">
                Explore plants <Arrow width={18} height={18} />
              </Link>
              <Link to="/signup" className="btn btn-outline">Join the community</Link>
            </div>
            <dl className="hero__stats">
              <div><dt>40+</dt><dd>Plants to explore</dd></div>
              <div><dt>3</dt><dd>Curated collections</dd></div>
              <div><dt>2 ways</dt><dd>Delivery or store visit</dd></div>
            </dl>
          </div>

          <div className="hero__media">
            <div className="hero__visual">
              <div className="hero__glow" />
              <div className="hero__frame" />
              <div className="slider">
                {SLIDES.map((s, i) => (
                  <img key={s.src} src={s.src} alt={s.alt} className={i === slide ? 'is-active' : ''} />
                ))}
                <div className="slider__dots">
                  {SLIDES.map((s, i) => (
                    <button key={s.src} className={i === slide ? 'is-active' : ''} onClick={() => setSlide(i)} aria-label={`Show slide ${i + 1}`} />
                  ))}
                </div>
              </div>
              <div className="hero__badge">
                <Leaf width={18} height={18} /> Fresh arrivals every week
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COLLECTIONS */}
      <section className="section" id="collections">
        <div className="container">
          <header className="section__head reveal">
            <span className="eyebrow">Plant collection</span>
            <h2>Find the right plant for your space</h2>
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

      {/* NEW PLANTS */}
      <section className="section section--tint" id="products">
        <div className="container">
          <header className="section__head reveal">
            <span className="eyebrow">Just in</span>
            <h2>New plants</h2>
            <p>Transform your space with the elegance of indoor plants.</p>
          </header>
          <div className="grid">
            {NEW_PLANTS.map((p, i) => <PlantCard key={p.name} plant={p} delay={i * 80} />)}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section" id="how">
        <div className="container">
          <header className="section__head reveal">
            <span className="eyebrow">How it works</span>
            <h2>From browsing to your home</h2>
            <p>See the plant, talk with us, then choose delivery or come and see it at our store.</p>
          </header>
          <Steps />
          <div className="center reveal">
            <Link to="/contact" className="btn btn-primary">Contact us <Arrow width={18} height={18} /></Link>
          </div>
        </div>
      </section>

      {/* TRENDING */}
      <section className="section section--tint">
        <div className="container">
          <header className="section__head reveal">
            <span className="eyebrow">Most loved</span>
            <h2>Trending plants</h2>
            <p>Enhance your decor with natural beauty.</p>
          </header>
          <div className="grid">
            {TRENDING_PLANTS.map((p, i) => <PlantCard key={p.name} plant={p} delay={i * 80} />)}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container">
          <div className="cta reveal">
            <h2>Not sure which plant is right for you?</h2>
            <p>Send us a message and we’ll help you choose. Then get it delivered, or visit our store and see it in person.</p>
            <Link to="/contact" className="btn btn-primary">Contact us <Arrow width={18} height={18} /></Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;

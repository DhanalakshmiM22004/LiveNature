import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import PlantCard from './PlantCard';
import useReveal from './useReveal';
import { CATEGORIES, getPlant, getRelated, getGallery } from '../data/plants';
import { Arrow, Mail, Truck, Store } from './Icons';
import FavButton from './FavButton';

// one photo (or a zoomed close-up of a photo)
const Photo = ({ view, alt }) => (
  <span className="gimg">
    <img
      src={view.src}
      alt={alt}
      style={view.zoom ? { transform: `scale(${view.zoom})`, transformOrigin: view.pos } : undefined}
    />
  </span>
);

const PlantDetail = () => {
  const { id } = useParams();
  const plant = getPlant(id);
  const [active, setActive] = useState(0);
  useReveal(id);
  useEffect(() => setActive(0), [id]);

  if (!plant) {
    return (
      <main className="page notfound">
        <h1>Plant not found</h1>
        <p>We couldn’t find that plant. Browse our collections to see all plants.</p>
        <Link to="/" className="btn btn-primary">Back to home</Link>
      </main>
    );
  }

  const cat = plant.collection ? CATEGORIES[plant.collection] : null;
  const related = getRelated(plant);
  const gallery = getGallery(plant);
  const enquire = { pathname: '/contact', search: `?plant=${encodeURIComponent(plant.name)}` };

  return (
    <main className="detail">
      <div className="container">
        <nav className="crumbs">
          <Link to="/">Home</Link> /{' '}
          {cat ? <><Link to={cat.path}>{cat.short}</Link> /{' '}</> : null}
          <span>{plant.name}</span>
        </nav>

        <div className="detail__grid">
          <div className="detail__media">
            <div className="detail__main">
              <Photo key={active} view={gallery[active]} alt={`${plant.name} - ${gallery[active].label}`} />
            </div>
            <div className="detail__thumbs" role="group" aria-label="More photos">
              {gallery.map((v, i) => (
                <button
                  key={v.label + i}
                  type="button"
                  className={i === active ? 'is-active' : ''}
                  onClick={() => setActive(i)}
                  aria-label={`Show photo ${i + 1}: ${v.label}`}
                  aria-pressed={i === active}
                >
                  <Photo view={v} alt="" />
                </button>
              ))}
            </div>
          </div>

          <div className="detail__info">
            <div className="detail__chips">
              {cat && <Link to={cat.path} className="chip">{cat.short}</Link>}
              {plant.type && <span className="chip chip--soft">{plant.type}</span>}
            </div>
            <h1>{plant.name}</h1>
            {plant.latin && <p className="detail__latin">{plant.latin}</p>}

            <div className="detail__price">
              <span className="detail__label">Price range</span>
              <strong>{plant.price || 'Contact us'}</strong>
            </div>
            <p className="detail__desc">{plant.desc}</p>

            <div className="detail__actions">
              <Link to={enquire} className="btn btn-primary">Enquire about this plant <Arrow width={18} height={18} /></Link>
              <Link to={{ pathname: '/contact', hash: '#store' }} className="btn btn-outline">Visit our store</Link>
              <FavButton plant={plant} variant="full" />
            </div>
            <p className="detail__note">Contact us for the exact price. Prices can change with the size of the plant.</p>

            <div className="getit">
              <h3>How to get this plant</h3>
              <ul>
                <li><span><Mail /></span><div><strong>Contact us</strong>Send an enquiry about this plant and we’ll reply to you.</div></li>
                <li><span><Truck /></span><div><strong>Home delivery</strong>Prefer delivery? Tell us and we’ll arrange it.</div></li>
                <li><span><Store /></span><div><strong>See it at our store</strong>Not sure about the plant? Visit our store and see it in person first.</div></li>
              </ul>
            </div>
          </div>
        </div>

        <section className="detail__more">
          <h2>You may also like</h2>
          <div className="grid">
            {related.map((p, i) => <PlantCard key={p.id} plant={p} delay={i * 70} />)}
          </div>
        </section>
      </div>
    </main>
  );
};

export default PlantDetail;

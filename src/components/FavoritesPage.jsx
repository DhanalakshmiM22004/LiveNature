import { Link } from 'react-router-dom';
import PlantCard from './PlantCard';
import PageBand from './PageBand';
import useReveal from './useReveal';
import { useFavorites } from './Favorites';
import { getPlant } from '../data/plants';
import { Heart, Arrow } from './Icons';

const FavoritesPage = () => {
  const { ids, clear } = useFavorites();
  const plants = ids.map(getPlant).filter(Boolean);
  useReveal(plants.length);

  const enquire = { pathname: '/contact', search: `?plant=${encodeURIComponent(plants.map((p) => p.name).join(', '))}` };

  return (
    <main className="page">
      <PageBand
        crumb="Favorites"
        title="My favorite plants"
        text="All the plants you saved with the heart button are collected here. Contact us about them, or come and see them at our store."
        pics={['/img/1735483820904.jpg', '/img/1736095547101.jpg', '/img/1736095547086.jpg']}
      />

      <div className="container favs">
        {plants.length === 0 ? (
          <div className="empty">
            <span className="empty__icon"><Heart width={34} height={34} /></span>
            <h3>No favorite plants yet</h3>
            <p>Tap the heart on any plant to save it here.</p>
            <div className="more__links">
              <Link to="/" className="btn btn-primary">Explore plants <Arrow width={18} height={18} /></Link>
              <Link to="/pet_friendly_plant" className="btn btn-outline">Pet friendly plants</Link>
            </div>
          </div>
        ) : (
          <>
            <div className="favs__bar">
              <h2>{plants.length} saved {plants.length === 1 ? 'plant' : 'plants'}</h2>
              <div className="favs__actions">
                <Link to={enquire} className="btn btn-primary btn-sm">Enquire about my favorites <Arrow width={16} height={16} /></Link>
                <button className="btn btn-ghost btn-sm" onClick={clear}>Clear all</button>
              </div>
            </div>
            <div className="grid">
              {plants.map((p, i) => <PlantCard key={p.id} plant={p} delay={(i % 4) * 70} />)}
            </div>
          </>
        )}
      </div>
    </main>
  );
};

export default FavoritesPage;

import { Link } from 'react-router-dom';
import PageBand from './PageBand';
import PlantCard from './PlantCard';
import useReveal from './useReveal';
import { useFavorites } from './favoritesContext';
import { getPlant } from '../data/plants';
import { Arrow, Heart } from './Icons';

const Favorites = () => {
  const { ids, clear } = useFavorites();
  // newest saved first; ignore ids of plants that no longer exist
  const plants = [...ids].reverse().map(getPlant).filter(Boolean);
  useReveal(plants.length);

  const enquire = {
    pathname: '/contact',
    search: `?plant=${encodeURIComponent(plants.map((p) => p.name).join(', '))}`,
  };

  return (
    <main className="page">
      <PageBand
        crumb="Favourites"
        title="My favourite plants"
        text="The plants you liked are collected here. Compare them, then contact us to arrange delivery or visit our store to see them in person."
        pics={['/img/1735483820904.jpg', '/img/1736095547101.jpg', '/img/1736095547086.jpg']}
      />

      <div className="container favpage">
        {plants.length > 0 ? (
          <>
            <div className="favpage__bar">
              <h2>{plants.length} saved {plants.length === 1 ? 'plant' : 'plants'}</h2>
              <div className="favpage__actions">
                <Link to={enquire} className="btn btn-primary btn-sm">Enquire about these plants <Arrow width={16} height={16} /></Link>
                <button className="btn btn-outline btn-sm" onClick={clear}>Clear all</button>
              </div>
            </div>
            <div className="grid">
              {plants.map((p, i) => <PlantCard key={p.id} plant={p} delay={(i % 4) * 70} />)}
            </div>
          </>
        ) : (
          <div className="favempty">
            <span className="favempty__icon"><Heart width={34} height={34} /></span>
            <h2>No favourite plants yet</h2>
            <p>Tap the heart on any plant to save it here. Your favourites stay saved on this device.</p>
            <Link to={{ pathname: '/', hash: '#collections' }} className="btn btn-primary">Explore plants <Arrow width={18} height={18} /></Link>
          </div>
        )}
      </div>
    </main>
  );
};

export default Favorites;

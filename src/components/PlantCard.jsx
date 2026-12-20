import { Link } from 'react-router-dom';
import { Arrow } from './Icons';
import FavButton from './FavButton';

const PlantCard = ({ plant, delay = 0 }) => {
  const to = `/plant/${plant.id}`;
  return (
    <article className="plant reveal" style={{ '--d': `${delay}ms` }}>
      <Link to={to} className="plant__img" aria-label={`View details of ${plant.name}`}>
        <img src={plant.img} alt={plant.name} loading="lazy" />
        {plant.price && <span className="plant__price">{plant.price}</span>}
      </Link>
      <FavButton plant={plant} />
      <div className="plant__body">
        <h3><Link to={to}>{plant.name}</Link></h3>
        {plant.latin && <em className="plant__latin">{plant.latin}</em>}
        <p>{plant.desc}</p>
        <Link to={to} className="plant__btn">View details <Arrow width={16} height={16} /></Link>
      </div>
    </article>
  );
};

export default PlantCard;

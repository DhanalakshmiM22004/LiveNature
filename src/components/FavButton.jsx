import { useState } from 'react';
import { Heart } from './Icons';
import { useFavorites } from './favoritesContext';

// Heart button. variant="full" shows text (used on the plant details page).
const FavButton = ({ plant, variant = 'icon' }) => {
  const { isFav, toggle } = useFavorites();
  const [pop, setPop] = useState(false);
  const on = isFav(plant.id);

  const click = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggle(plant.id);
    setPop(true);
    setTimeout(() => setPop(false), 400);
  };

  const label = on ? `Remove ${plant.name} from favourites` : `Save ${plant.name} to favourites`;

  return (
    <button
      type="button"
      className={`favbtn ${variant === 'full' ? 'favbtn--full' : ''} ${on ? 'is-on' : ''} ${pop ? 'pop' : ''}`}
      onClick={click}
      aria-pressed={on}
      aria-label={label}
      title={label}
    >
      <Heart width={variant === 'full' ? 20 : 20} height={20} fill={on ? 'currentColor' : 'none'} />
      {variant === 'full' && <span>{on ? 'Saved to favourites' : 'Save to favourites'}</span>}
    </button>
  );
};

export default FavButton;

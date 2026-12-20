import { Link } from 'react-router-dom';

// Sage header band with a collage of plant photos (used on Contact and About)
const PageBand = ({ crumb, title, text, pics = [] }) => (
  <section className="pagehead">
    <div className="container band">
      <div className="band__text">
        <nav className="crumbs"><Link to="/">Home</Link> / <span>{crumb}</span></nav>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
      {pics.length > 0 && (
        <div className="band__pics" aria-hidden="true">
          {pics.map((src, i) => (
            <img key={src} src={src} alt="" className={`band__pic band__pic--${i + 1}`} />
          ))}
        </div>
      )}
    </div>
  </section>
);

export default PageBand;

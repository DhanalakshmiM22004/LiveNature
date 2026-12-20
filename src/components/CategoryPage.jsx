import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import PlantCard from './PlantCard';
import useReveal from './useReveal';
import { CATEGORIES } from '../data/plants';
import { Search, Arrow } from './Icons';

const CategoryPage = ({ category }) => {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();

  const sections = useMemo(
    () =>
      category.sections
        .map((s) => ({
          ...s,
          plants: s.plants.filter((p) => !q || `${p.name} ${p.latin} ${p.desc}`.toLowerCase().includes(q)),
        }))
        .filter((s) => s.plants.length),
    [category, q]
  );
  const total = sections.reduce((n, s) => n + s.plants.length, 0);
  useReveal(`${category.path}|${q}`);

  return (
    <main className="page">
      <section className="pagehead">
        <div className="container pagehead__inner">
          <div>
            <nav className="crumbs"><Link to="/">Home</Link> / <span>{category.short}</span></nav>
            <h1>{category.title}</h1>
            <p>{category.subtitle}</p>
          </div>
          <label className="search">
            <Search width={18} height={18} />
            <input type="search" placeholder="Search plants…" value={query} onChange={(e) => setQuery(e.target.value)} />
          </label>
        </div>
      </section>

      <div className="container">
        <div className="tabs">
          {Object.values(CATEGORIES).map((c) => (
            <Link key={c.path} to={c.path} className={c.path === category.path ? 'is-active' : ''}>{c.short}</Link>
          ))}
        </div>

        {sections.map((s) => (
          <section className="catsec" key={s.title}>
            {category.sections.length > 1 && (
              <h2 className="catsec__title">{s.title}<span>{s.plants.length}</span></h2>
            )}
            <div className="grid">
              {s.plants.map((p, i) => <PlantCard key={p.name} plant={p} delay={(i % 4) * 70} />)}
            </div>
          </section>
        ))}

        {total === 0 && (
          <div className="empty">
            <h3>No plants match “{query}”</h3>
            <p>Try a different name, or clear the search.</p>
            <button className="btn btn-outline" onClick={() => setQuery('')}>Clear search</button>
          </div>
        )}

        <div className="more">
          <h3>Explore more collections</h3>
          <div className="more__links">
            {Object.values(CATEGORIES).filter((c) => c.path !== category.path).map((c) => (
              <Link key={c.path} to={c.path} className="btn btn-outline">{c.title} <Arrow width={16} height={16} /></Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
};

export default CategoryPage;

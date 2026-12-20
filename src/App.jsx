import { Route, Routes, Link, useLocation } from 'react-router-dom';
import Nav from './components/Nav';
import Footer from './components/Footer';
import Home from './components/Home';
import CategoryPage from './components/CategoryPage';
import PlantDetail from './components/PlantDetail';
import Contact from './components/Contact';
import About from './components/About';
import Favorites from './components/Favorites';
import SignIn from './components/SignIn';
import SignUp from './components/SignUp';
import ScrollManager from './components/ScrollManager';
import { CATEGORIES } from './data/plants';

const NotFound = () => (
  <main className="page notfound">
    <h1>Page not found</h1>
    <p>That page doesn’t exist, but there’s plenty of green to explore.</p>
    <Link to="/" className="btn btn-primary">Back to home</Link>
  </main>
);

const App = () => {
  const { pathname } = useLocation();
  const isAuth = pathname === '/signin' || pathname === '/signup';
  return (
  <>
    <ScrollManager />
    {!isAuth && <Nav />}
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/favorites" element={<Favorites />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/plant/:id" element={<PlantDetail />} />
      <Route path="/signin" element={<SignIn />} />
      <Route path="/signup" element={<SignUp />} />
      {Object.entries(CATEGORIES).map(([key, cat]) => (
        <Route key={key} path={cat.path} element={<CategoryPage category={cat} />} />
      ))}
      <Route path="*" element={<NotFound />} />
    </Routes>
    {!isAuth && <Footer />}
  </>
  );
};

export default App;

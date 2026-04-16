import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Banner from "../components/Banner";
import Reviews from "../components/Reviews";

function Home() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://www.themealdb.com/api/json/v1/1/categories.php")
      .then((r) => r.json())
      .then((data) => {
        setCategories(data.categories || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="main-content">
      <section className="hero-full">
        <div className="hero-bg-anim">
          <div className="hero-orb hero-orb-1"></div>
          <div className="hero-orb hero-orb-2"></div>
          <div className="hero-orb hero-orb-3"></div>
        </div>
        <div className="hero-full-inner">
          <div className="hero-full-badge">
            <i className="fa-solid fa-circle-check"></i>Free delivery on first
            order
          </div>
          <h1>
            Delicious food,
            <br />
            <span className="hero-accent">delivered fast</span>
          </h1>
          <p className="hero-full-desc">
            Explore cuisines from around the world. Order your favorite meals
            with just a few taps.
          </p>
          <div className="hero-full-btns">
            <Link to="/foods/Chicken" className="btn-accent">
              <i className="fa-solid fa-compass"></i> Explore Menu
            </Link>
            <Link to="/cart" className="btn-ghost">
              <i className="fa-solid fa-bag-shopping"></i> View Cart
            </Link>
          </div>
        </div>
      </section>

      <Banner />

      <section className="cat-section">
        <div className="section-bar">
          <h2 className="section-title">What's on your mind?</h2>
          <p className="section-desc">Browse by category</p>
        </div>
        {loading ? (
          <div className="cat-grid-skel">
            {Array.from({ length: 8 }).map((_, i) => (
              // eslint-disable-next-line react/no-array-index-key
              <div key={`skeleton-${i}`} className="cat-grid-skel-item">
                <div className="cat-grid-skel-circle"></div>
                <div className="cat-grid-skel-text"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="cat-grid">
            {categories.map((cat) => (
              <Link
                to={`/foods/${cat.strCategory}`}
                key={cat.idCategory}
                className="cat-grid-item"
              >
                <div className="cat-grid-circle">
                  <div className="cat-grid-circle-bg"></div>
                  <div className="cat-grid-circle-img">
                    <img src={cat.strCategoryThumb} alt={cat.strCategory} />
                  </div>
                </div>
                <span className="cat-grid-tag">{cat.strCategory}</span>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Reviews added here */}
      <Reviews />
    </div>
  );
}

export default Home;
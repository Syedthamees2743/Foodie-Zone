import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

const getRating = (id) => {
  const h = id
    .toString()
    .split("")
    .reduce((a, c) => a + c.codePointAt(0), 0);
  return (3.5 + (h % 15) / 10).toFixed(1);
};
const getPrice = (id) => {
  const h = id
    .toString()
    .split("")
    .reduce((a, c) => a + c.codePointAt(0), 0);
  return ((h % 20) + 5).toFixed(2);
};
const isVeg = (name) =>
  ![
    "chicken",
    "beef",
    "pork",
    "lamb",
    "meat",
    "fish",
    "shrimp",
    "seafood",
    "bacon",
    "ham",
    "turkey",
    "duck",
    "salmon",
    "tuna",
    "prawn",
    "crab",
  ].some((n) => name.toLowerCase().includes(n));

function Foods() {
  const { category } = useParams();
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`)
      .then((r) => r.json())
      .then((data) => {
        setFoods(data.meals || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [category]);

  return (
    <section className="page-foods">
      <div className="page-top">
        <Link to="/" className="back-pill">
          <i className="fa-solid fa-arrow-left"></i>
        </Link>
        <div className="page-top-info">
          <p className="page-crumb">Home / Categories</p>
          <h1 className="page-heading">{category}</h1>
        </div>
        {!loading && (
          <span className="page-count-badge">{foods.length} items</span>
        )}
      </div>
      {loading ? (
        <div className="food-grid">
          {Array.from({ length: 8 }).map((_, i) => (
            // eslint-disable-next-line react/no-array-index-key
            <div key={`skeleton-${i}`} className="food-card-skel">
              <div className="food-card-skel-img"></div>
              <div className="food-card-skel-body">
                <div className="food-card-skel-line"></div>
                <div className="food-card-skel-line short"></div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="food-grid">
          {foods.map((food) => {
            const veg = isVeg(food.strMeal),
              rating = getRating(food.idMeal);
            return (
              <Link
                to={`/food/${food.idMeal}`}
                key={food.idMeal}
                className="food-card"
              >
                <div className="food-card-img">
                  <img
                    src={food.strMealThumb}
                    alt={food.strMeal}
                    loading="lazy"
                  />
                  <div className={`food-card-veg ${veg ? "veg" : "nonveg"}`}>
                    <span></span>
                  </div>
                </div>
                <div className="food-card-body">
                  <h3>{food.strMeal}</h3>
                  <div className="food-card-meta">
                    <span
                      className={`food-card-rating ${Number.parseFloat(rating) >= 4 ? "rating-high" : ""}`}
                    >
                      <i className="fa-solid fa-star"></i> {rating}
                    </span>
                    <span className="food-card-time">
                      <i className="fa-regular fa-clock"></i> 20-30 min
                    </span>
                  </div>
                  <div className="food-card-bottom">
                    <span className="food-card-price">
                      ${getPrice(food.idMeal)}
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default Foods;
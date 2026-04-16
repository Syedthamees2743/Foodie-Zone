import { useState, useEffect, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const getPrice = (id) =>
  (
    (id
      .toString()
      .split("")
      .reduce((a, c) => a + c.charCodeAt(0), 0) %
      20) +
    5
  ).toFixed(2);
const getRating = (id) =>
  (
    3.5 +
    (id
      .toString()
      .split("")
      .reduce((a, c) => a + c.charCodeAt(0), 0) %
      15) /
      10
  ).toFixed(1);
const getRatingCount = (id) =>
  100 +
  (id
    .toString()
    .split("")
    .reduce((a, c) => a + c.charCodeAt(0), 0) %
    400);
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

function FoodDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [food, setFood] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(0);
  const [similar, setSimilar] = useState([]);
  const [showSticky, setShowSticky] = useState(false);
  const ingRef = useRef(null);
  const simRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    setQty(0);
  }, [id]);
  useEffect(() => {
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
      .then((r) => r.json())
      .then((data) => {
        setFood(data.meals?.[0] || null);
        setLoading(false);
      })
      .catch(() => {
        setFood(null);
        setLoading(false);
      });
  }, [id]);
  useEffect(() => {
    if (food?.strCategory)
      fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?c=${food.strCategory}`,
      )
        .then((r) => r.json())
        .then((data) =>
          setSimilar(
            (data.meals || [])
              .filter((m) => m.idMeal !== food.idMeal)
              .slice(0, 8),
          ),
        )
        .catch(() => setSimilar([]));
  }, [food?.strCategory, food?.idMeal]);
  useEffect(() => {
    const fn = () => setShowSticky(window.scrollY > 320);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const ingredients = food
    ? Array.from({ length: 20 }, (_, i) => ({
        name: food[`strIngredient${i + 1}`],
        measure: food[`strMeasure${i + 1}`] || "",
      })).filter((i) => i.name?.trim())
    : [];
  const scrollEl = (ref, dir, amt) =>
    ref.current?.scrollBy({
      left: dir === "left" ? -amt : amt,
      behavior: "smooth",
    });
  const handleAdd = () => {
    setQty(1);
    addToCart({
      id: food.idMeal,
      name: food.strMeal,
      image: food.strMealThumb,
      category: food.strCategory,
      price: getPrice(food.idMeal),
    });
  };
  const handleInc = () => {
    setQty((q) => q + 1);
    addToCart({
      id: food.idMeal,
      name: food.strMeal,
      image: food.strMealThumb,
      category: food.strCategory,
      price: getPrice(food.idMeal),
    });
  };
  const handleDec = () => {
    if (qty <= 1) setQty(0);
    else setQty((q) => q - 1);
  };
  const handleBuy = () => {
    if (qty === 0) handleAdd();
    alert("Order placed successfully!");
  };

  if (loading)
    return (
      <section className="page-detail">
        <div className="detail-skel-box">
          <div className="detail-skel-img"></div>
          <div className="detail-skel-body">
            <div className="skel-chip"></div>
            <div className="skel-h skel-h-lg"></div>
            <div className="skel-h"></div>
            <div className="skel-h short"></div>
          </div>
        </div>
      </section>
    );

  if (!food)
    return (
      <section className="page-detail">
        <Link to="/" className="back-pill">
          <i className="fa-solid fa-arrow-left"></i>
          <span>Back</span>
        </Link>
        <div className="detail-empty">
          <div className="detail-empty-icon">
            <i className="fa-solid fa-face-sad-tear"></i>
          </div>
          <h3>Meal not found</h3>
          <p>The meal you're looking for doesn't exist.</p>
          <Link to="/" className="btn-accent">
            <i className="fa-solid fa-house"></i> Go Home
          </Link>
        </div>
      </section>
    );

  const veg = isVeg(food.strMeal),
    price = getPrice(food.idMeal),
    rating = getRating(food.idMeal);

  return (
    <section className="page-detail">
      <div className="detail-back-row">
        <Link
          to={food.strCategory ? `/foods/${food.strCategory}` : "/"}
          className="back-pill"
        >
          <i className="fa-solid fa-arrow-left"></i>
          <span>Back</span>
        </Link>
      </div>
      <div className="detail-hero-img">
        <img src={food.strMealThumb} alt={food.strMeal} />
      </div>
      <div className="detail-content">
        <div className="detail-info-main">
          <div className="detail-badges-row">
            <div className={`detail-veg-badge ${veg ? "veg" : "nonveg"}`}>
              <span></span>
            </div>
            <span className="detail-cat-label">{food.strCategory}</span>
            {food.strArea && (
              <span className="detail-area-label">{food.strArea}</span>
            )}
          </div>
          <h1 className="detail-name-main">{food.strMeal}</h1>
          <div className="detail-stats-row">
            <span
              className={`detail-rating-pill ${parseFloat(rating) >= 4 ? "high" : ""}`}
            >
              <i className="fa-solid fa-star"></i> {rating}
              <span className="detail-rating-count">
                ({getRatingCount(food.idMeal)}+)
              </span>
            </span>
            <span className="detail-time-pill">
              <i className="fa-regular fa-clock"></i> 20-30 min
            </span>
          </div>
          <div className="detail-price-main">${price}</div>
        </div>
        <div className="detail-line"></div>
        <div className="detail-block">
          <h3 className="detail-block-title">About this meal</h3>
          <p className="detail-block-text">{food.strInstructions}</p>
        </div>
        {ingredients.length > 0 && (
          <>
            <div className="detail-line"></div>
            <div className="detail-block">
              <h3 className="detail-block-title">
                Ingredients{" "}
                <span className="detail-block-count">
                  ({ingredients.length})
                </span>
              </h3>
              <div className="detail-scroll-wrap">
                <button
                  className="detail-scroll-btn detail-scroll-left"
                  onClick={() => scrollEl(ingRef, "left", 260)}
                >
                  <i className="fa-solid fa-chevron-left"></i>
                </button>
                <div className="detail-ing-scroll" ref={ingRef}>
                  {ingredients.map((ing, i) => (
                    <div key={i} className="detail-ing-chip">
                      <img
                        src={`https://www.themealdb.com/images/ingredients/${encodeURIComponent(ing.name)}-Small.png`}
                        alt={ing.name}
                        onError={(e) => {
                          e.target.style.display = "none";
                        }}
                      />
                      <span className="detail-ing-name">{ing.name}</span>
                      {ing.measure && (
                        <span className="detail-ing-measure">
                          {ing.measure}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
                <button
                  className="detail-scroll-btn detail-scroll-right"
                  onClick={() => scrollEl(ingRef, "right", 260)}
                >
                  <i className="fa-solid fa-chevron-right"></i>
                </button>
              </div>
            </div>
          </>
        )}
        {food.strTags && (
          <>
            <div className="detail-line"></div>
            <div className="detail-block">
              <h3 className="detail-block-title">Tags</h3>
              <div className="detail-tags-row">
                {food.strTags.split(",").map((t) => (
                  <span key={t} className="detail-tag-pill">
                    #{t.trim()}
                  </span>
                ))}
              </div>
            </div>
          </>
        )}
        {similar.length > 0 && (
          <>
            <div className="detail-line"></div>
            <div className="detail-block">
              <h3 className="detail-block-title">You might also like</h3>
              <div className="detail-scroll-wrap">
                <button
                  className="detail-scroll-btn detail-scroll-left"
                  onClick={() => scrollEl(simRef, "left", 280)}
                >
                  <i className="fa-solid fa-chevron-left"></i>
                </button>
                <div className="detail-similar-scroll" ref={simRef}>
                  {similar.map((item) => (
                    <Link
                      to={`/food/${item.idMeal}`}
                      key={item.idMeal}
                      className="detail-similar-card"
                    >
                      <div className="detail-similar-img">
                        <img
                          src={item.strMealThumb}
                          alt={item.strMeal}
                          loading="lazy"
                        />
                      </div>
                      <span className="detail-similar-name">
                        {item.strMeal}
                      </span>
                      <span className="detail-similar-price">
                        ${getPrice(item.idMeal)}
                      </span>
                    </Link>
                  ))}
                </div>
                <button
                  className="detail-scroll-btn detail-scroll-right"
                  onClick={() => scrollEl(simRef, "right", 280)}
                >
                  <i className="fa-solid fa-chevron-right"></i>
                </button>
              </div>
            </div>
          </>
        )}
        <div className="detail-bottom-spacer"></div>
      </div>
      <div className={`detail-sticky-bar ${showSticky ? "show" : ""}`}>
        <div className="detail-sticky-info">
          <span className="detail-sticky-price">
            ${(price * Math.max(qty, 1)).toFixed(2)}
          </span>
          {qty > 1 && <span className="detail-sticky-qty-label">x{qty}</span>}
        </div>
        <div className="detail-sticky-actions">
          {qty === 0 ? (
            <button
              className="btn-accent detail-sticky-add"
              onClick={handleAdd}
            >
              <i className="fa-solid fa-plus"></i> ADD TO CART
            </button>
          ) : (
            <div className="detail-sticky-qty">
              <button className="sq-btn sq-minus" onClick={handleDec}>
                <i className="fa-solid fa-minus"></i>
              </button>
              <span className="sq-num">{qty}</span>
              <button className="sq-btn sq-plus" onClick={handleInc}>
                <i className="fa-solid fa-plus"></i>
              </button>
            </div>
          )}
          <button
            className="btn-accent detail-sticky-order"
            onClick={handleBuy}
          >
            Order Now
          </button>
        </div>
      </div>
    </section>
  );
}

export default FoodDetails;
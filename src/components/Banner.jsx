import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const offers = [
  {
    id: 1,
    title: "50% OFF",
    sub: "Up to ₹100 on first order",
    bg: "linear-gradient(135deg, #38bdf8, #0284c7)", // Blue Theme
    icon: "fa-solid fa-fire",
    link: "/foods/Chicken",
  },
  {
    id: 2,
    title: "FREE DELIVERY",
    sub: "On orders above ₹299",
    bg: "linear-gradient(135deg, #22c55e, #16a34a)",
    icon: "fa-solid fa-truck-fast",
    link: "/foods/Seafood",
  },
  {
    id: 3,
    title: "BUY 1 GET 1",
    sub: "On all desserts today",
    bg: "linear-gradient(135deg, #a855f7, #9333ea)",
    icon: "fa-solid fa-ice-cream",
    link: "/foods/Dessert",
  },
  {
    id: 4,
    title: "FLASH DEAL",
    sub: "Flat ₹75 off — code EMBER",
    bg: "linear-gradient(135deg, #f87171, #ef4444)",
    icon: "fa-solid fa-bolt",
    link: "/foods/Beef",
  },
  {
    id: 5,
    title: "WEEKEND SPECIAL",
    sub: "20% off on all meals",
    bg: "linear-gradient(135deg, #3b82f6, #2563eb)",
    icon: "fa-solid fa-champagne-glasses",
    link: "/foods/Pasta",
  },
  {
    id: 6,
    title: "MIDNIGHT CRUNCH",
    sub: "Late night snacks 30% off",
    bg: "linear-gradient(135deg, #facc15, #eab308)",
    icon: "fa-solid fa-moon",
    link: "/foods/Beef",
  },
  {
    id: 7,
    title: "HEALTHY BOWL",
    sub: "Salads starting at $8",
    bg: "linear-gradient(135deg, #4ade80, #22c55e)",
    icon: "fa-solid fa-leaf",
    link: "/foods/Vegetarian",
  },
];

function Banner() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const bannerRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    if (isPaused) {
      clearInterval(timerRef.current);
      return;
    }
    timerRef.current = setInterval(
      () => setActiveSlide((p) => (p + 1) % offers.length),
      3500,
    );
    return () => clearInterval(timerRef.current);
  }, [isPaused]);

  useEffect(() => {
    if (!bannerRef.current) return;
    const child = bannerRef.current.children[activeSlide];
    if (child)
      bannerRef.current.scrollTo({
        left: child.offsetLeft - 20,
        behavior: "smooth",
      });
  }, [activeSlide]);

  return (
    <section className="banner-section">
      <div className="section-bar">
        <h2 className="section-title">Best offers for you</h2>
      </div>
      <div
        className="banner-track-wrap"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="banner-track" ref={bannerRef}>
          {offers.map((offer, idx) => (
            <Link
              to={offer.link}
              key={offer.id}
              className={`banner-card ${activeSlide === idx ? "active" : ""}`}
              style={{ 
                // Staggered entrance animation based on index
                animationDelay: `${idx * 0.1}s` 
              }}
            >
              <div
                className="banner-card-bg"
                style={{ background: offer.bg }}
              ></div>
              <div className="banner-card-content">
                <div className="banner-card-icon">
                  <i className={`${offer.icon} banner-icon-anim`}></i>
                </div>
                <div className="banner-card-text">
                  <h3>{offer.title}</h3>
                  <p>{offer.sub}</p>
                </div>
                <div className="banner-card-arrow">
                  <i className="fa-solid fa-arrow-right"></i>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
      <div className="banner-dots">
        {offers.map((_, i) => (
          <button
            key={i}
            className={`banner-dot ${i === activeSlide ? "active" : ""}`}
            onClick={() => setActiveSlide(i)}
          />
        ))}
      </div>
    </section>
  );
}

export default Banner;
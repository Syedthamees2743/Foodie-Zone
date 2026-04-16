import { Link } from "react-router-dom";

const exploreLinks = [
  { label: "About Us", to: "/" },
  { label: "Careers", to: "/" },
  { label: "Partner with us", to: "/" },
  { label: "Blog", to: "/" },
];
const legalLinks = [
  { label: "Terms & Conditions", to: "/" },
  { label: "Privacy Policy", to: "/" },
  { label: "Cookie Policy", to: "/" },
  { label: "Refund Policy", to: "/" },
];
const categoryLinks = [
  "Chicken",
  "Beef",
  "Seafood",
  "Dessert",
  "Pasta",
  "Vegetarian",
  "Lamb",
  "Pork",
];
const socialLinks = [
  { icon: "fa-brands fa-instagram", label: "Instagram", url: "#" },
  { icon: "fa-brands fa-x-twitter", label: "Twitter", url: "#" },
  { icon: "fa-brands fa-facebook-f", label: "Facebook", url: "#" },
  { icon: "fa-brands fa-youtube", label: "YouTube", url: "#" },
  { icon: "fa-brands fa-linkedin-in", label: "LinkedIn", url: "#" },
];

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-accent-line"></div>
      <div className="footer-inner">
        <div className="footer-col footer-brand-col">
          <Link to="/" className="footer-brand">
            <div className="footer-brand-icon">
              <i className="fa-solid fa-utensils"></i>
            </div>
            <span>FoodieZone</span>
          </Link>
          <p className="footer-brand-desc">
            Order food online from restaurants and get it delivered. Serving in
            500+ cities.
          </p>
          <div className="footer-socials">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.url}
                className="footer-social"
                aria-label={s.label}
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className={s.icon}></i>
              </a>
            ))}
          </div>
        </div>
        <div className="footer-col">
          <h4 className="footer-heading">Explore</h4>
          <ul className="footer-links">
            {exploreLinks.map((l) => (
              <li key={l.label}>
                <Link to={l.to}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer-col">
          <h4 className="footer-heading">Food Categories</h4>
          <ul className="footer-links">
            {categoryLinks.map((c) => (
              <li key={c}>
                <Link to={`/foods/${c}`}>{c}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer-col">
          <h4 className="footer-heading">Contact</h4>
          <ul className="footer-links footer-contact-list">
            <li>
              <i className="fa-solid fa-location-dot"></i>
              <span>123 Food Street, Flavor City, 560001</span>
            </li>
            <li>
              <i className="fa-solid fa-phone"></i>
              <span>+91 98765 43210</span>
            </li>
            <li>
              <i className="fa-solid fa-envelope"></i>
              <span>hello@foodiezone.com</span>
            </li>
          </ul>
          <h4 className="footer-heading footer-legal-heading">Legal</h4>
          <ul className="footer-links">
            {legalLinks.map((l) => (
              <li key={l.label}>
                <Link to={l.to}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="footer-bottom-left">
          <span className="footer-bottom-brand">
            <i className="fa-solid fa-utensils"></i>
          </span>
          <p>
            &copy; {new Date().getFullYear()} FoodieZone Ltd. All rights
            reserved.
          </p>
        </div>
        <div className="footer-bottom-right">
          <span className="footer-bottom-loc">
            <i className="fa-solid fa-globe"></i> India
          </span>
          <span className="footer-bottom-loc">
            <i className="fa-solid fa-language"></i> English
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

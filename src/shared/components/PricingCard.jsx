export default function PricingCard({ title, desc, price, features, featured, cta }) {
  return (
    <article className={`price-card ${featured ? 'price-card--featured' : ''}`}>
      {featured && <div className="price-card__tag">Most popular</div>}
      <h3 className="price-card__title">{title}</h3>
      <p className="price-card__desc">{desc}</p>
      <div className="price-card__price">
        <span className="price-card__currency">$</span>
        <span className="price-card__amount">{price}</span>
        <span className="price-card__period">/mo</span>
      </div>
      <ul className="list list--compact">
        {features.map((feature, idx) => (
          <li key={idx} className="list__item">
            <span className="check">✓</span> {feature}
          </li>
        ))}
      </ul>
      <a className={`btn btn--full ${featured ? 'btn--primary' : 'btn--secondary'}`} href="#">
        {cta}
      </a>
    </article>
  );
}

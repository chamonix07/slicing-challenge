export default function Stats() {
  const stats = [
    { num: 3, label: 'Page sections' },
    { num: 12, label: 'Reusable components' },
    { num: 1, label: 'CSS file' },
    { num: 0, label: 'Dependencies' },
  ];

  return (
    <section className="stats">
      <div className="container">
        <div className="stats__grid">
          {stats.map((stat, idx) => (
            <div key={idx} className="stat">
              <div className="stat__num">{stat.num}</div>
              <div className="stat__label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

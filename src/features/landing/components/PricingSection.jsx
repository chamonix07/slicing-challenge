import PricingCard from '../../../shared/components/PricingCard';

export default function PricingSection() {
  const plans = [
    {
      title: 'Starter',
      desc: 'For beginners who want a clean template.',
      price: 0,
      features: ['1 landing page', 'Basic components', 'Community access'],
      cta: 'Choose Starter',
    },
    {
      title: 'Pro',
      desc: 'For students slicing weekly challenges.',
      price: 9,
      features: ['10 templates', 'Component checklist', 'Priority support'],
      featured: true,
      cta: 'Choose Pro',
    },
    {
      title: 'Team',
      desc: 'For group practice and code reviews.',
      price: 29,
      features: ['Unlimited templates', 'Team guidelines', 'Review sessions'],
      cta: 'Choose Team',
    },
  ];

  return (
    <section className="section" id="pricing">
      <div className="container">
        <div className="section__head">
          <h2 className="section__title">Pricing</h2>
          <p className="section__subtitle">Three cards with a highlighted plan. Great for component variants.</p>
        </div>

        <div className="grid grid--3">
          {plans.map((plan, idx) => (
            <PricingCard key={idx} {...plan} />
          ))}
        </div>
      </div>
    </section>
  );
}

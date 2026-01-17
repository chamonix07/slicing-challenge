import FAQItem from '../../../shared/components/FAQItem';

export default function FAQSection() {
  const faqs = [
    {
      question: 'What does "slicing" mean?',
      answer: 'Slicing means breaking a page into reusable UI components, then rebuilding it using those components.',
      open: true,
    },
    {
      question: 'Should we slice by section or by UI pattern?',
      answer: 'Start by section, then extract repeated patterns like buttons, cards, badges, and layout wrappers.',
    },
    {
      question: 'Can we change the design?',
      answer: 'Yes. After slicing, you can theme it, add dark mode, or replace content as long as structure remains similar.',
    },
  ];

  return (
    <section className="section section--alt" id="faq">
      <div className="container">
        <div className="section__head">
          <h2 className="section__title">FAQ</h2>
          <p className="section__subtitle">Each item can become its own component.</p>
        </div>

        <div className="faq">
          {faqs.map((faq, idx) => (
            <FAQItem key={idx} {...faq} />
          ))}
        </div>
      </div>
    </section>
  );
}

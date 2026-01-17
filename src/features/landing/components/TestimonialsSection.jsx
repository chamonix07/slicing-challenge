import TestimonialCard from '../../../shared/components/TestimonialCard';

export default function TestimonialsSection() {
  const testimonials = [
    {
      text: 'I finally understood how to split a page into components without overthinking.',
      avatar: 'avatar--a',
      name: 'Alya',
      role: 'Frontend student',
    },
    {
      text: 'The section layout is clean and the cards are perfect for reuse.',
      avatar: 'avatar--c',
      name: 'Bima',
      role: 'Bootcamp participant',
    },
    {
      text: 'Easy to theme. I swapped colors and added dark mode in 10 minutes.',
      avatar: 'avatar--e',
      name: 'Citra',
      role: 'Junior developer',
    },
  ];

  return (
    <section className="section section--alt" id="testimonials">
      <div className="container">
        <div className="section__head">
          <h2 className="section__title">Loved by learners</h2>
          <p className="section__subtitle">Great for practicing props, lists, and layout.</p>
        </div>

        <div className="grid grid--3">
          {testimonials.map((testimonial, idx) => (
            <TestimonialCard key={idx} {...testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
}

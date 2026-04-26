// eslint-disable-next-line @typescript-eslint/no-explicit-any
const TestimonialCard: React.FC<{ testimonial: any }> = ({ testimonial }) => (
  <div className="testimonial-card">
    <div className="stars">
      {Array(testimonial.stars).fill(0).map((_, i) => (
        <span key={i} style={{ color: '#FFD700', marginRight: '4px' }}>★</span>
      ))}
    </div>
    <h3 className="test-title">{testimonial.title}</h3>
    <p className="test-text">"{testimonial.text}"</p>
    <div className="client-info">
      <img src={testimonial.clientImage} alt={testimonial.clientName} className="avatar" />
      <div className="details">
        <span className="name">{testimonial.clientName}</span>
        <span className="loc">{testimonial.clientLocation}</span>
      </div>
    </div>
  </div>
);
export default TestimonialCard

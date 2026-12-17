import { useEffect, useState } from 'react';
import api from '../api/axios';
import StarRating from './StarRating';

export default function Testimonials() {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    api
      .get('/reviews')
      .then((res) => {
        setReviews(res.data.slice(0, 3));
      })
      .catch((err) => {
        console.error('Failed to load reviews:', err);
      });
  }, []);

  if (reviews.length === 0) {
    return null;
  }

  return (
    <section className="section alt">
      <p className="section-label">Customer Feedback</p>

      <h2>What Our Clients Say</h2>

      <div className="card-grid">
        {reviews.map((review) => (
          <div key={review.id} className="testimonial">
            <p className="stars">
              <StarRating rating={review.rating} />
            </p>

            <p>{review.comment}</p>

            <p className="testimonial-author">
              — {review.User?.fullName || 'Verified Customer'}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
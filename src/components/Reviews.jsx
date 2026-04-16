const reviewsData = [
  {
    id: 1,
    name: "Sophia L.",
    initials: "SL",
    rating: 5,
    text: "Absolutely delicious! The butter chicken arrived hot and the flavors were incredible. Will definitely order again.",
    time: "2 hours ago",
    verified: true,
    helpful: 24,
  },
  {
    id: 2,
    name: "Michael R.",
    initials: "MR",
    rating: 4,
    text: "Great variety of food options. The delivery was a bit slow during rush hour, but the quality made up for it.",
    time: "5 hours ago",
    verified: true,
    helpful: 12,
  },
  {
    id: 3,
    name: "Elena K.",
    initials: "EK",
    rating: 5,
    text: "I'm obsessed with their desserts! The chocolate lava cake is to die for. Perfect presentation too.",
    time: "1 day ago",
    verified: true,
    helpful: 18,
  },
  {
    id: 4,
    name: "David P.",
    initials: "DP",
    rating: 5,
    text: "Best food delivery app I've used. The app is so smooth and the tracking is accurate. Highly recommended!",
    time: "1 day ago",
    verified: false,
    helpful: 8,
  },
  {
    id: 5,
    name: "Sarah J.",
    initials: "SJ",
    rating: 4,
    text: "Portion sizes are generous and prices are fair. The packaging kept everything fresh and spill-free.",
    time: "2 days ago",
    verified: true,
    helpful: 15,
  },
];

function Reviews() {
  const reviewsList = [...reviewsData, ...reviewsData];

  const renderStars = (rating) => {
    return [0, 1, 2, 3, 4].map((idx) => (
      <i
        key={`star-filled-${idx}-${rating}`}
        className={`fa-solid fa-star ${idx < rating ? "filled" : ""}`}
      ></i>
    ));
  };

  return (
    <section className="review-section">
      <div className="section-bar">
        <h2 className="section-title">Customer Love</h2>
        <p className="section-desc">What people are saying</p>
      </div>

      <div className="review-track-wrap">
        <div className="review-track">
          {reviewsList.map((review, index) => (
            <div key={`${review.id}-${index}`} className="review-card">
              <div className="review-card-top">
                <div className="review-avatar">
                  <span>{review.initials}</span>
                </div>
                <div className="review-card-info">
                  <h4>{review.name}</h4>
                  <div className="review-stars">
                    {renderStars(review.rating)}
                  </div>
                </div>
                <span className="review-time">{review.time}</span>
              </div>

              <p className="review-text">{review.text}</p>

              <div className="review-card-bottom">
                {review.verified && (
                  <div className="review-verified">
                    <i className="fa-solid fa-circle-check"></i> Verified
                  </div>
                )}
                <div className="review-helpful">
                  <i className="fa-regular fa-thumbs-up"></i> Helpful (
                  {review.helpful})
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Reviews;
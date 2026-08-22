import ScreenShell from "./components/ScreenShell";
import ScreenHeader from "./components/ScreenHeader";
import Card from "./components/Card";
import Stars from "./components/Stars";

import styles from "./CaptainRatingsScreen.module.scss";

const CaptainRatingsScreen = ({ theme, navigate }) => {
  const reviews = [
    {
      name: "Priya M.",
      rating: 5,
      comment: "Super smooth drive, very polite!",
      date: "Today",
    },
    {
      name: "Rohan K.",
      rating: 5,
      comment: "Best driver, clean car. Highly recommend!",
      date: "Yesterday",
    },
    {
      name: "Sneha J.",
      rating: 4,
      comment: "Good drive, slightly early arrival.",
      date: "Aug 11",
    },
    {
      name: "Amit V.",
      rating: 5,
      comment: "Professional and safe driving. Thank you!",
      date: "Aug 10",
    },
  ];

  const ratingDistribution = [
    { star: 5, width: "88%" },
    { star: 4, width: "9%" },
    { star: 3, width: "2%" },
    { star: 2, width: "1%" },
    { star: 1, width: "1%" },
  ];

  return (
    <ScreenShell theme={theme}>
      <ScreenHeader
        title="Ratings & Reviews"
        onBack="captain-profile"
        navigate={navigate}
      />

      <div className={styles.container}>

        {/* Overall Rating */}
        <Card className={styles.overallCard}>
          <div className={styles.overallRating}>

            <p className={styles.ratingValue}>
              4.9
            </p>

            <Stars rating={5} />

            <p className={styles.reviewCount}>
              3,241 reviews
            </p>

          </div>

          {/* Rating Distribution */}
          <div className={styles.distribution}>
            {ratingDistribution.map(({ star, width }) => (
              <div
                key={star}
                className={styles.ratingRow}
              >
                <span className={styles.starNumber}>
                  {star}
                </span>

                <div className={styles.progressTrack}>
                  <div
                    className={styles.progressBar}
                    style={{ width }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Reviews */}
        <div className={styles.reviews}>
          {reviews.map((review, index) => (
            <Card
              key={`${review.name}-${index}`}
              className={styles.reviewCard}
            >
              <div className={styles.reviewHeader}>

                <div className={styles.reviewer}>
                  <div className={styles.reviewerAvatar}>
                    👤
                  </div>

                  <div>
                    <p className={styles.reviewerName}>
                      {review.name}
                    </p>

                    <p className={styles.reviewDate}>
                      {review.date}
                    </p>
                  </div>
                </div>

                <Stars
                  rating={review.rating}
                  size={12}
                />

              </div>

              <p className={styles.comment}>
                {review.comment}
              </p>
            </Card>
          ))}
        </div>

      </div>
    </ScreenShell>
  );
};

export default CaptainRatingsScreen;
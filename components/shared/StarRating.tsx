import styles from './StarRating.module.css';

export default function StarRating({ rating, size = 18 }: { rating: number; size?: number }) {
  const stars = [1, 2, 3, 4, 5];
  return (
    <div className={styles.stars} style={{ gap: size * 0.2 + 'px' }}>
      {stars.map((star) => {
        const filled = rating >= star;
        const partial = !filled && rating > star - 1;
        const fillPercent = partial ? Math.round((rating - (star - 1)) * 100) : filled ? 100 : 0;
        return (
          <span key={star} className={styles.star} style={{ fontSize: size + 'px', position: 'relative', display: 'inline-block' }}>
            <span style={{ color: '#e0e0e0' }}>★</span>
            <span
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                width: fillPercent + '%',
                overflow: 'hidden',
                color: '#f5c842',
              }}
            >
              ★
            </span>
          </span>
        );
      })}
    </div>
  );
}

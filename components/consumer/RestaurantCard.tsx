'use client';

import Link from 'next/link';
import StarRating from '@/components/shared/StarRating';
import styles from './RestaurantCard.module.css';
import { Restaurant } from '@/types';
import { FiMapPin, FiClock, FiUsers } from 'react-icons/fi';

const TIMES = ['18:00', '19:00', '19:30', '20:00', '20:30'];

export default function RestaurantCard({ restaurant }: { restaurant: Restaurant }) {
  return (
    <Link href={`/consumer/${restaurant.id}`} className={styles.card}>
      <div className={styles.imageWrapper}>
        <img src={restaurant.image} alt={restaurant.name} className={styles.image} />
        <div className={styles.badge}>{restaurant.priceRange}</div>
        <div className={styles.cuisineBadge}>{restaurant.cuisine}</div>
      </div>
      <div className={styles.body}>
        <div className={styles.top}>
          <h3 className={styles.name}>{restaurant.name}</h3>
          <div className={styles.rating}>
            <StarRating rating={restaurant.rating} size={14} />
            <span className={styles.ratingNum}>{restaurant.rating}</span>
            <span className={styles.reviewCount}>({restaurant.reviewCount})</span>
          </div>
        </div>
        <div className={styles.meta}>
          <span className={styles.metaItem}>
            <FiMapPin size={12} /> {restaurant.location}
          </span>
          <span className={styles.metaItem}>
            <FiUsers size={12} /> {restaurant.tables.length} tables
          </span>
        </div>
        <div className={styles.times}>
          <div className={styles.timesLabel}>
            <FiClock size={12} /> Available today
          </div>
          <div className={styles.timesRow}>
            {TIMES.map((t) => (
              <span key={t} className={styles.timeChip}>{t}</span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}

'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import ConsumerNav from '@/components/consumer/ConsumerNav';
import StarRating from '@/components/shared/StarRating';
import BookingModal from '@/components/consumer/BookingModal';
import styles from './restaurant.module.css';
import { Restaurant, Table } from '@/types';
import { FiMapPin, FiClock, FiUsers, FiStar } from 'react-icons/fi';

export default function RestaurantDetailPage({ params }: { params: { restaurantId: string } }) {
  const { data: session } = useSession();
  const router = useRouter();
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedTable, setSelectedTable] = useState<Table | null>(null);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [showBooking, setShowBooking] = useState(false);
  const [selectedTime, setSelectedTime] = useState('');
  const [activeTab, setActiveTab] = useState<'overview' | 'tables' | 'reviews'>('overview');

  useEffect(() => {
    fetch(`/api/restaurants/${params.restaurantId}`)
      .then((r) => r.json())
      .then((data) => {
        setRestaurant(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
        router.push('/consumer');
      });
  }, [params.restaurantId, router]);

  const handleBookTable = (table: Table, time: string) => {
    if (!session) {
      router.push('/auth/signin');
      return;
    }
    setSelectedTable(table);
    setSelectedTime(time);
    setShowBooking(true);
  };

  const getLocationLabel = (loc: string) => {
    const labels: Record<string, string> = {
      window: '🪟 Window',
      outdoor: '🌿 Outdoor',
      bar: '🍹 Bar',
      main: '🍽️ Main Hall',
      private: '🔒 Private Room',
      booth: '💺 Booth',
    };
    return labels[loc] || loc;
  };

  const times = ['17:00','17:30','18:00','18:30','19:00','19:30','20:00','20:30','21:00','21:30'];

  if (loading) {
    return (
      <div className={styles.loadingPage}>
        <div className={styles.spinner}></div>
      </div>
    );
  }

  if (!restaurant) return null;

  return (
    <div className={styles.page}>
      <ConsumerNav session={session} />
      <div className={styles.hero}>
        <img src={restaurant.image} alt={restaurant.name} className={styles.heroImage} />
        <div className={styles.heroOverlay}>
          <div className="container">
            <div className={styles.heroInfo}>
              <span className={styles.cuisine}>{restaurant.cuisine}</span>
              <h1 className={styles.name}>{restaurant.name}</h1>
              <div className={styles.meta}>
                <span className={styles.metaItem}>
                  <FiMapPin size={16} />
                  {restaurant.location}
                </span>
                <span className={styles.metaItem}>
                  <FiStar size={16} />
                  {restaurant.rating} ({restaurant.reviewCount} reviews)
                </span>
                <span className={styles.metaItem}>
                  <FiClock size={16} />
                  {restaurant.openingHours}
                </span>
                <span className={styles.priceRange}>{restaurant.priceRange}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className={styles.tabs}>
          {(['overview', 'tables', 'reviews'] as const).map((tab) => (
            <button
              key={tab}
              className={`${styles.tab} ${activeTab === tab ? styles.tabActive : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        <div className={styles.content}>
          {activeTab === 'overview' && (
            <div className={styles.overview}>
              <div className={styles.overviewMain}>
                <h2>About {restaurant.name}</h2>
                <p className={styles.description}>{restaurant.description}</p>
                <div className={styles.infoGrid}>
                  <div className={styles.infoCard}>
                    <FiMapPin size={20} className={styles.infoIcon} />
                    <div>
                      <strong>Address</strong>
                      <p>{restaurant.address}</p>
                    </div>
                  </div>
                  <div className={styles.infoCard}>
                    <FiClock size={20} className={styles.infoIcon} />
                    <div>
                      <strong>Hours</strong>
                      <p>{restaurant.openingHours}</p>
                    </div>
                  </div>
                  <div className={styles.infoCard}>
                    <FiUsers size={20} className={styles.infoIcon} />
                    <div>
                      <strong>Tables Available</strong>
                      <p>{restaurant.tables.length} tables</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className={styles.overviewSide}>
                <div className={styles.quickBook}>
                  <h3>Quick Book</h3>
                  <label className={styles.label}>Date</label>
                  <input
                    type="date"
                    className={styles.dateInput}
                    value={selectedDate}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSelectedDate(e.target.value)}
                  />
                  <label className={styles.label}>Available Times</label>
                  <div className={styles.timesGrid}>
                    {times.map((t) => (
                      <button
                        key={t}
                        className={styles.timeBtn}
                        onClick={() => {
                          if (restaurant.tables.length > 0) {
                            handleBookTable(restaurant.tables[0], t);
                          }
                        }}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'tables' && (
            <div className={styles.tablesSection}>
              <div className={styles.dateSelector}>
                <label className={styles.label}>Select Date:</label>
                <input
                  type="date"
                  className={styles.dateInput}
                  value={selectedDate}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSelectedDate(e.target.value)}
                />
              </div>
              <div className={styles.tablesGrid}>
                {restaurant.tables.map((table) => (
                  <div key={table.id} className={styles.tableCard}>
                    <div className={styles.tableHeader}>
                      <h3 className={styles.tableName}>{table.name}</h3>
                      <span className={styles.tableLocation}>{getLocationLabel(table.location)}</span>
                    </div>
                    <div className={styles.tableInfo}>
                      <FiUsers size={14} />
                      <span>Seats {table.capacity} guests</span>
                    </div>
                    <p className={styles.tableDescription}>{table.description}</p>
                    <div className={styles.tableTimesLabel}>Available times:</div>
                    <div className={styles.tableTimesGrid}>
                      {times.map((t) => (
                        <button
                          key={t}
                          className={styles.tableTimeBtn}
                          onClick={() => handleBookTable(table, t)}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className={styles.reviewsSection}>
              <div className={styles.reviewsSummary}>
                <div className={styles.ratingBig}>{restaurant.rating}</div>
                <StarRating rating={restaurant.rating} size={28} />
                <p>{restaurant.reviewCount} reviews</p>
              </div>
              <div className={styles.reviewsList}>
                {restaurant.reviews.map((review) => (
                  <div key={review.id} className={styles.reviewCard}>
                    <div className={styles.reviewHeader}>
                      <div className={styles.reviewAvatar}>
                        {review.userName.charAt(0)}
                      </div>
                      <div>
                        <strong>{review.userName}</strong>
                        <p className={styles.reviewDate}>{new Date(review.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                      </div>
                      <div className={styles.reviewRating}>
                        <StarRating rating={review.rating} size={16} />
                      </div>
                    </div>
                    <p className={styles.reviewComment}>{review.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {showBooking && selectedTable && (
        <BookingModal
          restaurant={restaurant}
          table={selectedTable}
          date={selectedDate}
          time={selectedTime}
          session={session}
          onClose={() => setShowBooking(false)}
          onSuccess={() => {
            setShowBooking(false);
          }}
        />
      )}
    </div>
  );
}

'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import ConsumerNav from '@/components/consumer/ConsumerNav';
import RestaurantCard from '@/components/consumer/RestaurantCard';
import SearchBar from '@/components/consumer/SearchBar';
import styles from './consumer.module.css';
import { Restaurant } from '@/types';

export default function ConsumerPage() {
  const { data: session } = useSession();
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [filtered, setFiltered] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCuisine, setSelectedCuisine] = useState('all');
  const [selectedPrice, setSelectedPrice] = useState('all');

  useEffect(() => {
    fetch('/api/restaurants')
      .then((r) => r.json())
      .then((data) => {
        setRestaurants(data);
        setFiltered(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    let result = restaurants;
    if (searchQuery) {
      result = result.filter(
        (r) =>
          r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          r.cuisine.toLowerCase().includes(searchQuery.toLowerCase()) ||
          r.location.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    if (selectedCuisine !== 'all') {
      result = result.filter((r) => r.cuisine.toLowerCase().includes(selectedCuisine.toLowerCase()));
    }
    if (selectedPrice !== 'all') {
      result = result.filter((r) => r.priceRange === selectedPrice);
    }
    setFiltered(result);
  }, [searchQuery, selectedCuisine, selectedPrice, restaurants]);

  return (
    <div className={styles.page}>
      <ConsumerNav session={session} />
      <div className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.heroLogo}>🌽</div>
          <h1 className={styles.heroTitle}>MAIZ</h1>
          <p className={styles.heroSubtitle}>Reserve your table at the finest restaurants</p>
          <SearchBar
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            selectedCuisine={selectedCuisine}
            setSelectedCuisine={setSelectedCuisine}
            selectedPrice={selectedPrice}
            setSelectedPrice={setSelectedPrice}
          />
        </div>
      </div>
      <main className={styles.main}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Available Restaurants</h2>
            <span className={styles.resultCount}>{filtered.length} restaurants found</span>
          </div>
          {loading ? (
            <div className={styles.loading}>
              <div className={styles.spinner}></div>
              <p>Loading restaurants...</p>
            </div>
          ) : filtered.length === 0 ? (
            <div className={styles.empty}>
              <span className={styles.emptyIcon}>🌮</span>
              <h3>No restaurants found</h3>
              <p>Try adjusting your search or filters</p>
            </div>
          ) : (
            <div className={styles.grid}>
              {filtered.map((restaurant) => (
                <RestaurantCard key={restaurant.id} restaurant={restaurant} />
              ))}
            </div>
          )}
        </div>
      </main>
      <footer className={styles.footer}>
        <div className="container">
          <div className={styles.footerContent}>
            <div className={styles.footerLogo}>🌽 MAIZ</div>
            <p className={styles.footerText}>© 2024 MAIZ. Connecting diners with extraordinary Mexican dining experiences.</p>
            <div className={styles.footerLinks}>
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Contact Us</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

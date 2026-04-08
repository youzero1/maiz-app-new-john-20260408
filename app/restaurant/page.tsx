'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import RestaurantNav from '@/components/restaurant/RestaurantNav';
import BookingsTable from '@/components/restaurant/BookingsTable';
import GanttChart from '@/components/restaurant/GanttChart';
import styles from './restaurant.module.css';
import { Booking, Restaurant } from '@/types';
import { FiCalendar, FiList, FiBarChart2, FiUsers, FiAlertCircle } from 'react-icons/fi';

export default function RestaurantDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [view, setView] = useState<'list' | 'gantt'>('list');
  const [loading, setLoading] = useState(true);

  const restaurantId = (session?.user as any)?.restaurantId || 'rest-001';

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin?callbackUrl=/restaurant');
    }
  }, [status, router]);

  useEffect(() => {
    Promise.all([
      fetch(`/api/bookings?restaurantId=${restaurantId}&date=${selectedDate}`).then((r) => r.json()),
      fetch(`/api/restaurants/${restaurantId}`).then((r) => r.json()),
    ])
      .then(([bookingsData, restaurantData]) => {
        setBookings(Array.isArray(bookingsData) ? bookingsData : []);
        setRestaurant(restaurantData);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [restaurantId, selectedDate]);

  const stats = {
    total: bookings.length,
    confirmed: bookings.filter((b) => b.status === 'confirmed').length,
    pending: bookings.filter((b) => b.status === 'pending').length,
    guests: bookings.reduce((sum, b) => sum + b.partySize, 0),
    allergies: bookings.filter((b) => b.allergies && b.allergies.length > 0).length,
  };

  if (status === 'loading' || loading) {
    return (
      <div className={styles.loadingPage}>
        <div className={styles.spinner}></div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <RestaurantNav session={session} restaurant={restaurant} />
      <main className={styles.main}>
        <div className="container">
          <div className={styles.header}>
            <div>
              <h1 className={styles.title}>Dashboard</h1>
              <p className={styles.subtitle}>{restaurant?.name || 'Restaurant'} — Reservations Overview</p>
            </div>
            <div className={styles.datePicker}>
              <FiCalendar size={18} className={styles.dateIcon} />
              <input
                type="date"
                className={styles.dateInput}
                value={selectedDate}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSelectedDate(e.target.value)}
              />
            </div>
          </div>

          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <div className={styles.statIcon} style={{ background: '#e8f4fd' }}>
                <FiList size={20} style={{ color: '#2196f3' }} />
              </div>
              <div>
                <div className={styles.statValue}>{stats.total}</div>
                <div className={styles.statLabel}>Total Bookings</div>
              </div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statIcon} style={{ background: '#e8f5e9' }}>
                <FiCalendar size={20} style={{ color: '#4caf50' }} />
              </div>
              <div>
                <div className={styles.statValue}>{stats.confirmed}</div>
                <div className={styles.statLabel}>Confirmed</div>
              </div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statIcon} style={{ background: '#fff8e1' }}>
                <FiBarChart2 size={20} style={{ color: '#ff9800' }} />
              </div>
              <div>
                <div className={styles.statValue}>{stats.pending}</div>
                <div className={styles.statLabel}>Pending</div>
              </div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statIcon} style={{ background: '#f3e5f5' }}>
                <FiUsers size={20} style={{ color: '#9c27b0' }} />
              </div>
              <div>
                <div className={styles.statValue}>{stats.guests}</div>
                <div className={styles.statLabel}>Expected Guests</div>
              </div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statIcon} style={{ background: '#fce4ec' }}>
                <FiAlertCircle size={20} style={{ color: '#e91e63' }} />
              </div>
              <div>
                <div className={styles.statValue}>{stats.allergies}</div>
                <div className={styles.statLabel}>Allergy Alerts</div>
              </div>
            </div>
          </div>

          <div className={styles.viewToggle}>
            <button
              className={`${styles.viewBtn} ${view === 'list' ? styles.viewBtnActive : ''}`}
              onClick={() => setView('list')}
            >
              <FiList size={16} /> List View
            </button>
            <button
              className={`${styles.viewBtn} ${view === 'gantt' ? styles.viewBtnActive : ''}`}
              onClick={() => setView('gantt')}
            >
              <FiBarChart2 size={16} /> Gantt View
            </button>
          </div>

          {view === 'list' ? (
            <BookingsTable bookings={bookings} restaurant={restaurant} />
          ) : (
            <GanttChart bookings={bookings} restaurant={restaurant} date={selectedDate} />
          )}
        </div>
      </main>
    </div>
  );
}

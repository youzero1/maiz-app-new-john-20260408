'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { signOut } from 'next-auth/react';
import styles from './ConsumerNav.module.css';
import { FiUser, FiLogOut, FiLogIn, FiChevronDown } from 'react-icons/fi';
import type { Session } from 'next-auth';

export default function ConsumerNav({ session }: { session: Session | null }) {
  const router = useRouter();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <nav className={styles.nav}>
      <div className={styles.inner}>
        <Link href="/consumer" className={styles.logo}>
          <span className={styles.logoIcon}>🌽</span>
          <span className={styles.logoText}>MAIZ</span>
        </Link>
        <div className={styles.actions}>
          {session ? (
            <div className={styles.userMenu}>
              <button
                className={styles.userBtn}
                onClick={() => setDropdownOpen(!dropdownOpen)}
              >
                <div className={styles.avatar}>
                  {session.user?.name?.charAt(0) || 'U'}
                </div>
                <span className={styles.userName}>{session.user?.name || 'User'}</span>
                <FiChevronDown size={14} />
              </button>
              {dropdownOpen && (
                <div className={styles.dropdown}>
                  <div className={styles.dropdownHeader}>
                    <p className={styles.dropdownName}>{session.user?.name}</p>
                    <p className={styles.dropdownEmail}>{session.user?.email}</p>
                  </div>
                  <button
                    className={styles.dropdownItem}
                    onClick={() => { router.push('/consumer/bookings'); setDropdownOpen(false); }}
                  >
                    <FiUser size={14} /> My Bookings
                  </button>
                  <button
                    className={styles.dropdownItem}
                    onClick={() => signOut({ callbackUrl: '/auth/signin' })}
                  >
                    <FiLogOut size={14} /> Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              className={styles.signInBtn}
              onClick={() => router.push('/auth/signin')}
            >
              <FiLogIn size={16} /> Sign In
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

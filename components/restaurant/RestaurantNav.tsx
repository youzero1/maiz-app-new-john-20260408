'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { signOut } from 'next-auth/react';
import { Session } from 'next-auth';
import { Restaurant } from '@/types';

interface RestaurantNavProps {
  session: Session | null;
  restaurant: Restaurant | null;
}

export default function RestaurantNav({ session, restaurant }: RestaurantNavProps) {
  const router = useRouter();

  return (
    <nav
      style={{
        background: '#1a1a2e',
        color: '#fff',
        padding: '0 2rem',
        height: '64px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
      }}
    >
      <Link
        href="/restaurant"
        style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', color: '#fff' }}
      >
        <span style={{ fontSize: '1.5rem' }}>🌽</span>
        <span style={{ fontWeight: 700, fontSize: '1.2rem', letterSpacing: '0.05em' }}>MAIZ</span>
        {restaurant && (
          <span style={{ color: '#aaa', fontSize: '0.9rem', marginLeft: '0.5rem' }}>
            | {restaurant.name}
          </span>
        )}
      </Link>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        {session?.user && (
          <span style={{ color: '#ccc', fontSize: '0.9rem' }}>
            {session.user.name || session.user.email}
          </span>
        )}
        <button
          onClick={() => signOut({ callbackUrl: '/auth/signin' })}
          style={{
            padding: '0.4rem 1rem',
            background: 'transparent',
            border: '1px solid #555',
            borderRadius: '0.4rem',
            color: '#fff',
            cursor: 'pointer',
            fontSize: '0.9rem',
          }}
        >
          Sign Out
        </button>
      </div>
    </nav>
  );
}

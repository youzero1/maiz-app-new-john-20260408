'use client';

import { Booking, Restaurant } from '@/types';

interface BookingsTableProps {
  bookings: Booking[];
  restaurant: Restaurant | null;
}

export default function BookingsTable({ bookings, restaurant }: BookingsTableProps) {
  if (bookings.length === 0) {
    return (
      <div
        style={{
          textAlign: 'center',
          padding: '3rem',
          color: '#888',
          background: '#fafafa',
          borderRadius: '1rem',
          border: '1px solid #eee',
        }}
      >
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📋</div>
        <h3>No bookings for this date</h3>
        <p>Reservations will appear here once customers book tables.</p>
      </div>
    );
  }

  return (
    <div
      style={{
        background: '#fff',
        borderRadius: '1rem',
        border: '1px solid #eee',
        overflow: 'hidden',
      }}
    >
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#f5f5f5' }}>
            {['Guest', 'Table', 'Time', 'Party', 'Duration', 'Allergies', 'Requests', 'Status'].map(
              (h) => (
                <th
                  key={h}
                  style={{
                    padding: '0.75rem 1rem',
                    textAlign: 'left',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    color: '#555',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    borderBottom: '1px solid #eee',
                  }}
                >
                  {h}
                </th>
              )
            )}
          </tr>
        </thead>
        <tbody>
          {bookings.map((booking, idx) => (
            <tr
              key={booking.id}
              style={{
                background: idx % 2 === 0 ? '#fff' : '#fafafa',
                borderBottom: '1px solid #f0f0f0',
              }}
            >
              <td style={{ padding: '0.75rem 1rem' }}>
                <div style={{ fontWeight: 500 }}>{booking.userName}</div>
                <div style={{ fontSize: '0.8rem', color: '#888' }}>{booking.userEmail}</div>
              </td>
              <td style={{ padding: '0.75rem 1rem', color: '#555' }}>{booking.tableId}</td>
              <td style={{ padding: '0.75rem 1rem', fontWeight: 500 }}>{booking.time}</td>
              <td style={{ padding: '0.75rem 1rem', color: '#555' }}>{booking.partySize} guests</td>
              <td style={{ padding: '0.75rem 1rem', color: '#555' }}>{booking.duration} min</td>
              <td style={{ padding: '0.75rem 1rem' }}>
                {booking.allergies && booking.allergies.length > 0 ? (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem' }}>
                    {booking.allergies.map((a) => (
                      <span
                        key={a}
                        style={{
                          background: '#fce4ec',
                          color: '#c62828',
                          padding: '0.15rem 0.4rem',
                          borderRadius: '0.25rem',
                          fontSize: '0.75rem',
                          fontWeight: 500,
                        }}
                      >
                        {a}
                      </span>
                    ))}
                  </div>
                ) : (
                  <span style={{ color: '#aaa', fontSize: '0.85rem' }}>None</span>
                )}
              </td>
              <td
                style={{
                  padding: '0.75rem 1rem',
                  color: '#555',
                  fontSize: '0.85rem',
                  maxWidth: '180px',
                }}
              >
                {booking.specialRequests || <span style={{ color: '#aaa' }}>—</span>}
              </td>
              <td style={{ padding: '0.75rem 1rem' }}>
                <span
                  style={{
                    padding: '0.25rem 0.6rem',
                    borderRadius: '1rem',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    background:
                      booking.status === 'confirmed'
                        ? '#e8f5e9'
                        : booking.status === 'pending'
                        ? '#fff8e1'
                        : '#fce4ec',
                    color:
                      booking.status === 'confirmed'
                        ? '#2e7d32'
                        : booking.status === 'pending'
                        ? '#f57f17'
                        : '#c62828',
                  }}
                >
                  {booking.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

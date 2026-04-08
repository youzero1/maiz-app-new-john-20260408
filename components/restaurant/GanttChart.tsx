'use client';

import { Booking, Restaurant } from '@/types';

interface GanttChartProps {
  bookings: Booking[];
  restaurant: Restaurant | null;
  date: string;
}

const HOURS = ['17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00'];

const COLORS = [
  '#4caf50', '#2196f3', '#ff9800', '#9c27b0', '#f44336',
  '#00bcd4', '#ff5722', '#607d8b', '#795548', '#e91e63',
];

function timeToMinutes(time: string): number {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
}

export default function GanttChart({ bookings, restaurant, date }: GanttChartProps) {
  const startMinute = timeToMinutes('17:00');
  const endMinute = timeToMinutes('22:00');
  const totalMinutes = endMinute - startMinute;

  const tables = restaurant?.tables || [];

  if (tables.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '3rem', color: '#888' }}>
        <p>No table data available.</p>
      </div>
    );
  }

  return (
    <div
      style={{
        background: '#fff',
        borderRadius: '1rem',
        border: '1px solid #eee',
        overflow: 'auto',
        padding: '1.5rem',
      }}
    >
      <h3 style={{ marginBottom: '1rem', color: '#333' }}>
        Gantt View — {date}
      </h3>

      {/* Time axis */}
      <div style={{ display: 'flex', marginLeft: '140px', marginBottom: '0.5rem' }}>
        {HOURS.map((h) => (
          <div
            key={h}
            style={{
              flex: 1,
              fontSize: '0.75rem',
              color: '#888',
              textAlign: 'left',
              borderLeft: '1px solid #f0f0f0',
              paddingLeft: '4px',
            }}
          >
            {h}
          </div>
        ))}
      </div>

      {/* Rows per table */}
      {tables.map((table, tidx) => {
        const tableBookings = bookings.filter((b) => b.tableId === table.id);
        return (
          <div
            key={table.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: '0.5rem',
              minHeight: '40px',
            }}
          >
            {/* Table label */}
            <div
              style={{
                width: '140px',
                flexShrink: 0,
                fontSize: '0.85rem',
                fontWeight: 500,
                color: '#444',
                paddingRight: '0.5rem',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {table.name}
              <span style={{ color: '#aaa', fontWeight: 400 }}> ({table.capacity}p)</span>
            </div>

            {/* Timeline */}
            <div
              style={{
                flex: 1,
                position: 'relative',
                height: '36px',
                background: '#f9f9f9',
                borderRadius: '0.5rem',
                border: '1px solid #eee',
                overflow: 'hidden',
              }}
            >
              {/* Grid lines */}
              {HOURS.map((h, i) => (
                <div
                  key={h}
                  style={{
                    position: 'absolute',
                    left: `${(i / (HOURS.length - 1)) * 100}%`,
                    top: 0,
                    bottom: 0,
                    width: '1px',
                    background: '#ebebeb',
                  }}
                />
              ))}

              {/* Booking blocks */}
              {tableBookings.map((booking, bidx) => {
                const bookingStart = timeToMinutes(booking.time);
                const bookingEnd = bookingStart + (booking.duration || 90);
                const left = ((bookingStart - startMinute) / totalMinutes) * 100;
                const width = ((booking.duration || 90) / totalMinutes) * 100;

                if (bookingStart < startMinute || bookingEnd > endMinute) return null;

                return (
                  <div
                    key={booking.id}
                    title={`${booking.userName} (${booking.partySize} guests) — ${booking.time}`}
                    style={{
                      position: 'absolute',
                      left: `${left}%`,
                      width: `${width}%`,
                      top: '4px',
                      bottom: '4px',
                      background: COLORS[bidx % COLORS.length],
                      borderRadius: '0.3rem',
                      display: 'flex',
                      alignItems: 'center',
                      paddingLeft: '0.3rem',
                      overflow: 'hidden',
                      cursor: 'default',
                      opacity: 0.9,
                    }}
                  >
                    <span
                      style={{
                        color: '#fff',
                        fontSize: '0.7rem',
                        fontWeight: 600,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {booking.userName}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}

      {/* Legend */}
      {bookings.length === 0 && (
        <p style={{ textAlign: 'center', color: '#aaa', marginTop: '1rem' }}>
          No bookings to display for this date.
        </p>
      )}
    </div>
  );
}

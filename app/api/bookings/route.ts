import { NextRequest, NextResponse } from 'next/server';
import { BOOKINGS } from '@/lib/data';
import { Booking } from '@/types';

let bookingsStore: Booking[] = [...BOOKINGS];

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const restaurantId = searchParams.get('restaurantId');
  const userId = searchParams.get('userId');
  const date = searchParams.get('date');

  let filtered = bookingsStore;

  if (restaurantId) {
    filtered = filtered.filter((b) => b.restaurantId === restaurantId);
  }
  if (userId) {
    filtered = filtered.filter((b) => b.userId === userId);
  }
  if (date) {
    filtered = filtered.filter((b) => b.date === date);
  }

  return NextResponse.json(filtered);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const newBooking: Booking = {
    ...body,
    id: 'book-' + Date.now(),
    createdAt: new Date().toISOString(),
    status: 'confirmed',
  };
  bookingsStore.push(newBooking);
  return NextResponse.json(newBooking, { status: 201 });
}

export async function PUT(request: NextRequest) {
  const body = await request.json();
  const index = bookingsStore.findIndex((b) => b.id === body.id);
  if (index === -1) {
    return NextResponse.json({ error: 'Booking not found' }, { status: 404 });
  }
  bookingsStore[index] = { ...bookingsStore[index], ...body };
  return NextResponse.json(bookingsStore[index]);
}

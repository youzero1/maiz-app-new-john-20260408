import { NextRequest, NextResponse } from 'next/server';
import { RESTAURANTS } from '@/lib/data';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const restaurant = RESTAURANTS.find((r) => r.id === params.id);
  if (!restaurant) {
    return NextResponse.json({ error: 'Restaurant not found' }, { status: 404 });
  }
  return NextResponse.json(restaurant);
}

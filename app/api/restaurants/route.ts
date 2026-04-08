import { NextResponse } from 'next/server';
import { RESTAURANTS } from '@/lib/data';

export async function GET() {
  return NextResponse.json(RESTAURANTS);
}

import { NextResponse } from 'next/server';
import { buildMetric } from '@/lib/mock-data';

export async function GET() {
  const metrics = ['Crowd', 'Parking', 'Transport', 'Weather'].map((title, index) => buildMetric(title, index));
  return NextResponse.json({ updatedAt: new Date().toISOString(), metrics });
}

import { NextResponse } from 'next/server';
import { buildMetric } from '@/lib/mock-data';

export async function GET() {
  const metrics = ['Crowd', 'Parking', 'Transport', 'Weather'].map(buildMetric);
  return NextResponse.json({ updatedAt: new Date().toISOString(), metrics });
}

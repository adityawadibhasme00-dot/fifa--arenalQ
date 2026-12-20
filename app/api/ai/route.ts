import { NextRequest, NextResponse } from 'next/server';

function buildReply(message: string, context: string) {
  const lower = message.toLowerCase();
  if (lower.includes('exit')) return `For ${context}, the safest exit flow is to stagger by block and redirect through Gate C with a 6-minute walking time.`;
  if (lower.includes('food')) return `Top nearby options are Garden Bowl, North Tacos and Halftime Pizza. Current queue estimate is 4 to 7 minutes.`;
  if (lower.includes('medical')) return `Nearest medical resource is Team Alpha-2 with AED node M-4. Estimated response time is 2 minutes.`;
  if (lower.includes('security')) return `Security posture is stable. One medium-priority crowd anomaly is under observation with rerouting ready.`;
  return `ArenalQ AI analyzed your request in ${context}. Recommended action: monitor live conditions, notify the relevant squad, and keep the audience routing adaptive.`;
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const reply = buildReply(body.message ?? '', body.context ?? 'the current workspace');
  return NextResponse.json({ reply, provider: 'simulated-vertex-gemini' });
}

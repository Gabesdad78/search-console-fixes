import { NextResponse } from 'next/server';

export async function GET() {
  const adsenseClientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;
  
  if (!adsenseClientId) {
    return new NextResponse('# AdSense not configured. Set NEXT_PUBLIC_ADSENSE_CLIENT_ID in your environment variables.', {
      headers: {
        'Content-Type': 'text/plain',
      },
    });
  }

  const adsTxt = `# Ads.txt for SEO Fixes Hub
# This file verifies authorized digital sellers

${adsenseClientId} google.com, DIRECT, f08c47fec0942fa0
`;

  return new NextResponse(adsTxt, {
    headers: {
      'Content-Type': 'text/plain',
    },
  });
}

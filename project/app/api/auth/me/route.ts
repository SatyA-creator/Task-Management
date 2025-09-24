import { NextRequest, NextResponse } from 'next/server';
import { authenticateToken } from '@/middleware/auth';

export async function GET(request: NextRequest) {
  try {
    const auth = await authenticateToken(request);
    
    if (auth.error) {
      return NextResponse.json({ error: auth.error }, { status: 401 });
    }

    return NextResponse.json({ user: auth.user });

  } catch (error: any) {
    console.error('Auth me error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
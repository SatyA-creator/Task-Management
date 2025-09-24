import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { authenticateToken } from '@/middleware/auth';

export async function GET(request: NextRequest) {
  try {
    const auth = await authenticateToken(request);
    if (auth.error) {
      return NextResponse.json({ error: auth.error }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get('limit') || '10');

    const activities = await prisma.activity.findMany({
      take: limit,
      include: {
        user: {
          select: { id: true, name: true, email: true }
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    return NextResponse.json({ activities });

  } catch (error: any) {
    console.error('Get activities error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
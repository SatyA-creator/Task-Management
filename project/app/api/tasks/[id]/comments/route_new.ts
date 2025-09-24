import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { authenticateToken } from '@/middleware/auth';

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const auth = await authenticateToken(request);
    if (auth.error) {
      return NextResponse.json({ error: auth.error }, { status: 401 });
    }

    const { content } = await request.json();

    if (!content) {
      return NextResponse.json(
        { error: 'Comment content is required' },
        { status: 400 }
      );
    }

    const task = await prisma.task.findUnique({
      where: { id: params.id }
    });

    if (!task) {
      return NextResponse.json({ error: 'Task not found' }, { status: 404 });
    }

    if (!auth.user) {
      return NextResponse.json({ error: 'User not found' }, { status: 401 });
    }

    const comment = await prisma.comment.create({
      data: {
        content,
        taskId: params.id,
        userId: auth.user.id
      },
      include: {
        user: {
          select: { id: true, name: true, email: true }
        }
      }
    });

    // Log activity
    await prisma.activity.create({
      data: {
        userId: auth.user.id,
        action: 'COMMENTED',
        entity: 'TASK',
        entityId: task.id,
        details: `Commented on task: ${task.title}`
      }
    });

    return NextResponse.json({
      message: 'Comment added successfully',
      comment
    }, { status: 201 });

  } catch (error: any) {
    console.error('Comment creation error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
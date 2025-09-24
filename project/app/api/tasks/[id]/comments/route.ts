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

    if (!content?.trim()) {
      return NextResponse.json(
        { error: 'Comment content is required' },
        { status: 400 }
      );
    }

    // Check if task exists
    const task = await prisma.task.findUnique({
      where: { id: params.id }
    });

    if (!task) {
      return NextResponse.json(
        { error: 'Task not found' },
        { status: 404 }
      );
    }

    // Create comment
    const comment = await prisma.comment.create({
      data: {
        taskId: params.id,
        userId: auth.user!.id,
        content: content.trim(),
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          }
        }
      }
    });

    // Get updated task with all comments
    const updatedTask = await prisma.task.findUnique({
      where: { id: params.id },
      include: {
        comments: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
              }
            }
          },
          orderBy: {
            createdAt: 'asc'
          }
        }
      }
    });

    // Create activity log
    await prisma.activity.create({
      data: {
        userId: auth.user!.id,
        action: 'COMMENTED',
        entity: 'TASK',
        entityId: params.id,
        details: `Added a comment to task "${task.title}"`,
      }
    });

    return NextResponse.json({
      message: 'Comment added successfully',
      comment,
      task: updatedTask
    });

  } catch (error: any) {
    console.error('Add comment error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
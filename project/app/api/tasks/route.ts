import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { authenticateToken } from '@/middleware/auth';
import { CreateTaskData } from '@/types';

export async function GET(request: NextRequest) {
  try {
    const auth = await authenticateToken(request);
    if (auth.error) {
      return NextResponse.json({ error: auth.error }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const priority = searchParams.get('priority');
    const assignedTo = searchParams.get('assignedTo');
    const search = searchParams.get('search');

    let where: any = {};

    if (status && status !== 'all') {
      where.status = status.toUpperCase();
    }
    if (priority && priority !== 'all') {
      where.priority = priority.toUpperCase();
    }
    if (assignedTo && assignedTo !== 'all') {
      where.assignedToId = assignedTo;
    }
    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } }
      ];
    }

    const tasks = await prisma.task.findMany({
      where,
      include: {
        assignedTo: {
          select: { id: true, name: true, email: true }
        },
        createdBy: {
          select: { id: true, name: true, email: true }
        },
        comments: {
          include: {
            user: {
              select: { id: true, name: true, email: true }
            }
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    return NextResponse.json({ tasks });

  } catch (error: any) {
    console.error('Get tasks error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const auth = await authenticateToken(request);
    if (auth.error) {
      return NextResponse.json({ error: auth.error }, { status: 401 });
    }

    const body: CreateTaskData = await request.json();
    const { title, description, priority, dueDate, assignedTo, category } = body;

    if (!title || !description || !dueDate) {
      return NextResponse.json(
        { error: 'Title, description, and due date are required' },
        { status: 400 }
      );
    }

    if (!auth.user) {
      return NextResponse.json({ error: 'User not found' }, { status: 401 });
    }

    const task = await prisma.task.create({
      data: {
        title,
        description,
        priority: priority.toUpperCase() as any,
        dueDate: new Date(dueDate),
        assignedToId: assignedTo || null,
        createdById: auth.user.id,
        category
      },
      include: {
        assignedTo: {
          select: { id: true, name: true, email: true }
        },
        createdBy: {
          select: { id: true, name: true, email: true }
        }
      }
    });

    // Log activity
    await prisma.activity.create({
      data: {
        userId: auth.user.id,
        action: 'CREATED',
        entity: 'TASK',
        entityId: task.id,
        details: `Created task: ${title}`
      }
    });

    return NextResponse.json({ 
      message: 'Task created successfully', 
      task 
    }, { status: 201 });

  } catch (error: any) {
    console.error('Create task error:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}
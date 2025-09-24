import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { TaskStatus } from '@prisma/client';
import { authenticateToken } from '@/middleware/auth';

export async function GET(request: NextRequest) {
  try {
    const auth = await authenticateToken(request);
    if (auth.error) {
      return NextResponse.json({ error: auth.error }, { status: 401 });
    }

    const now = new Date();
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

    // Get all tasks counts
    const totalTasks = await prisma.task.count();
    const completedTasks = await prisma.task.count({ where: { status: TaskStatus.DONE } });
    const pendingTasks = await prisma.task.count({ where: { status: { not: TaskStatus.DONE } } });
    const overdueTasks = await prisma.task.count({
      where: {
        status: { not: TaskStatus.DONE },
        dueDate: { lt: now }
      }
    });
    const tasksThisWeek = await prisma.task.count({
      where: {
        createdAt: { gte: weekAgo }
      }
    });

    // Get task counts by priority
    const tasksByPriority = await prisma.task.groupBy({
      by: ['priority'],
      _count: { priority: true }
    });

    // Get task counts by status
    const tasksByStatus = await prisma.task.groupBy({
      by: ['status'],
      _count: { status: true }
    });

    const priorityMap = { low: 0, medium: 0, high: 0 };
    tasksByPriority.forEach(item => {
      if (item.priority) {
        priorityMap[item.priority.toLowerCase() as keyof typeof priorityMap] = item._count.priority;
      }
    });

    const statusMap = { todo: 0, inProgress: 0, done: 0 };
    tasksByStatus.forEach(item => {
      if (item.status) {
        const key = item.status === 'TODO' ? 'todo' : 
                   item.status === 'IN_PROGRESS' ? 'inProgress' : 'done';
        statusMap[key as keyof typeof statusMap] = item._count.status;
      }
    });

    const stats = {
      totalTasks,
      completedTasks,
      pendingTasks,
      overdueTasks,
      tasksThisWeek,
      tasksByPriority: priorityMap,
      tasksByStatus: statusMap
    };

    return NextResponse.json(stats);

  } catch (error: any) {
    console.error('Get dashboard stats error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
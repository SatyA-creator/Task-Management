'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { DashboardStats } from '@/types';

interface TaskChartProps {
  stats: DashboardStats;
}

const PRIORITY_COLORS = ['#10b981', '#f59e0b', '#ef4444'];
const STATUS_COLORS = ['#6b7280', '#3b82f6', '#10b981'];

export function TaskChart({ stats }: TaskChartProps) {
  const priorityData = [
    { name: 'Low', value: stats.tasksByPriority.low },
    { name: 'Medium', value: stats.tasksByPriority.medium },
    { name: 'High', value: stats.tasksByPriority.high }
  ];

  const statusData = [
    { name: 'To Do', value: stats.tasksByStatus.todo },
    { name: 'In Progress', value: stats.tasksByStatus.inProgress },
    { name: 'Done', value: stats.tasksByStatus.done }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Tasks by Priority</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={priorityData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={60}
                fill="#8884d8"
                dataKey="value"
              >
                {priorityData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={PRIORITY_COLORS[index % PRIORITY_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Tasks by Status</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={statusData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
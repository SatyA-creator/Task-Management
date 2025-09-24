'use client';

import { useQuery } from '@tanstack/react-query';
import { Layout } from '@/components/layout/Layout';
import { StatsCards } from '@/components/dashboard/StatsCards';
import { TaskChart } from '@/components/dashboard/TaskChart';
import { RecentActivity } from '@/components/dashboard/RecentActivity';
import { QuickTaskForm } from '@/components/dashboard/QuickTaskForm';
import { dashboardAPI } from '@/lib/api';

export default function DashboardPage() {
  const { data: stats } = useQuery({
    queryKey: ['dashboard-stats'],
    queryFn: () => dashboardAPI.getStats().then(res => res.data),
  });

  const { data: activities } = useQuery({
    queryKey: ['recent-activities'],
    queryFn: () => dashboardAPI.getActivities(5).then(res => res.data.activities),
  });

  return (
    <Layout>
      <div className="p-6 max-w-7xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
          <p className="text-gray-600">Welcome back! Here's what's happening with your tasks.</p>
        </div>

        {stats && <StatsCards stats={stats} />}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            {stats && <TaskChart stats={stats} />}
          </div>
          <div className="space-y-6">
            <QuickTaskForm />
            {activities && <RecentActivity activities={activities} />}
          </div>
        </div>
      </div>
    </Layout>
  );
}
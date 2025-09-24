export interface User {
  id: string;
  name: string;
  email: string;
  role: 'ADMIN' | 'TEAM_LEAD' | 'MEMBER';
  createdAt: string;
  updatedAt?: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'TODO' | 'IN_PROGRESS' | 'DONE';
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
  dueDate: string;
  assignedTo?: User;
  createdBy: User;
  comments: Comment[];
  attachments?: string[];
  category?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Comment {
  id: string;
  taskId: string;
  userId: string;
  user: User;
  content: string;
  createdAt: string;
}

export interface CreateTaskData {
  title: string;
  description: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
  dueDate: string;
  assignedTo?: string;
  category?: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  role?: 'ADMIN' | 'TEAM_LEAD' | 'MEMBER';
}

export interface DashboardStats {
  totalTasks: number;
  completedTasks: number;
  pendingTasks: number;
  overdueTasks: number;
  tasksThisWeek: number;
  tasksByPriority: {
    low: number;
    medium: number;
    high: number;
  };
  tasksByStatus: {
    todo: number;
    inProgress: number;
    done: number;
  };
}

export interface Activity {
  id: string;
  userId: string;
  user: User;
  action: string;
  entity: 'TASK' | 'COMMENT' | 'USER';
  entityId: string;
  details: string;
  createdAt: string;
}
export interface MemberPerformance {
  userId: string;

  name: string;

  completedTasks: number;
}


export interface WeeklyReport {
  id: string;

  projectId: string;

  week: string;

  tasksCreated: number;

  tasksCompleted: number;

  averageCompletionTime: number;

  membersPerformance: MemberPerformance[];

  projectProgress: number;

  createdAt: Date;
}
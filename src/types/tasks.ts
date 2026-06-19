export enum TaskStatus {
  TODO = "TODO",
  IN_PROGRESS = "IN_PROGRESS",
  DONE = "DONE",
}


export enum TaskPriority {
  LOW = "LOW",
  MEDIUM = "MEDIUM",
  HIGH = "HIGH",
}


export interface Task {
  id: string;

  projectId: string;

  title: string;

  description: string;

  assignedTo?: {
    id: string;
    name: string;
  };

  createdBy: string;

  status: TaskStatus;

  priority: TaskPriority;

  createdAt: Date;

  dueDate?: Date;

  completedAt?: Date;

  updatedAt: Date;
}
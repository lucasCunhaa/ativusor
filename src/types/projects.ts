export enum ProjectStatus {
  ACTIVE = "active",
  COMPLETED = "completed",
  ARCHIVED = "archived",
}

export interface Project {
  id: string;

  name: string;
  description: string;
  category: string;

  ownerId: string;

  accessCode: string;

  status: ProjectStatus;

  startDate?: Date;
  expectedEndDate?: Date;

  membersCount: number;

  tasksTotal: number;
  tasksCompleted: number;

  createdAt: Date;
  updatedAt: Date;
}

export enum MemberRole {
  OWNER = "OWNER",
  MEMBER = "MEMBER",
}

export interface ProjectMember {
  id: string;
  userId: string;

  name: string;
  email: string;

  role: MemberRole;

  joinedAt: Date;
}
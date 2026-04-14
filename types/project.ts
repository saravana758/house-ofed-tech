export type ProjectStatus = "active" | "completed" | "paused";

export interface Project {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  progress: number;
  tasksTotal: number;
  tasksDone: number;
  dueDate: string; // ISO date string
  team: string[]; // List of member initials/names
  gradient: string;
  tag: string;
  tagColor: string;
}

export type ProjectFormData = Omit<Project, "id">;
